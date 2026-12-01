import {
  useLocale,
  useMutation,
  useParent,
  useParentQueryValue,
  useParentValue,
  useUserIdentity,
} from "@saasquatch/component-boilerplate";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
} from "@saasquatch/universal-hooks";
import { gql } from "graphql-request";
import JSONPointer from "jsonpointer";
import { CurrentTaxDocument } from "../../../saasquatch";
import {
  COUNTRIES_QUERY_NAMESPACE,
  CountriesQuery,
  TAX_CONTEXT_NAMESPACE,
  TAX_FORM_CONTEXT_NAMESPACE,
  TaxContext,
  TaxCountry,
  TaxDocumentType,
  USER_FORM_CONTEXT_NAMESPACE,
  USER_QUERY_NAMESPACE,
  UserFormContext,
  UserQuery,
} from "../data";
import { TAX_FORM_UPDATED_EVENT_KEY } from "../eventKeys";
import { IndirectDetailsSlotViewProps } from "../sqm-user-info-form/small-views/IndirectTaxDetailsView";
import {
  INDIRECT_TAX_PROVINCES,
  INDIRECT_TAX_SPAIN_REGIONS,
} from "../subregions";
import { getCountryObj, validTaxDocument } from "../utils";
import { IndirectTaxForm } from "./sqm-indirect-tax-form";

export type ConnectPartnerResult = {
  createImpactConnection: {
    success: boolean;
    validationErrors: { field: string; message: string }[];
    user: {
      id: string;
      accountId: string;
      impactConnection: {
        connected: boolean;
        publisher: {
          brandedSignup: boolean;
          requiredTaxDocumentType: TaxDocumentType | null;
          currentTaxDocument: null | CurrentTaxDocument;
        };
      } | null;
    } | null;
  };
};

export type StartImpactConnectionResult = {
  startImpactConnection: ConnectPartnerResult["createImpactConnection"];
};

export type CompletePartnerResult = {
  completeImpactConnection: ConnectPartnerResult["createImpactConnection"];
};
type ImpactConnectionInput = {
  user: {
    id: string;
    accountId: string;
  };
  firstName: string;
  lastName: string;
  countryCode: string;
  currency: string;
  address: string;
  city: string;
  state: string;
  postalCode: string;
  phoneNumber?: string;
  phoneNumberCountryCode?: string;
  indirectTaxCountryCode?: string;
  indirectTaxRegion?: string;
  indirectTaxId?: string;
  additionalTaxId?: string;
  withholdingTaxId?: string;
};

export const CONNECT_PARTNER = gql`
  mutation createImpactConnection($vars: ImpactConnectionInput!) {
    createImpactConnection(impactConnectionInput: $vars) {
      success
      validationErrors {
        field
        message
      }
      user {
        id
        accountId
        impactConnection {
          connected
          publisher {
            brandedSignup
            requiredTaxDocumentType
            currentTaxDocument {
              type
              status
            }
          }
        }
      }
    }
  }
`;

export const COMPLETE_PARTNER = gql`
  mutation completeImpactConnection($vars: ImpactConnectionInput!) {
    completeImpactConnection(impactConnectionInput: $vars) {
      success
      validationErrors {
        field
        message
      }
      user {
        id
        accountId
        impactConnection {
          connected
          publisher {
            phoneNumber
            phoneNumberCountryCode
            brandedSignup
            requiredTaxDocumentType
            currentTaxDocument {
              type
              status
            }
          }
        }
      }
    }
  }
`;

function getOption(countries: TaxCountry[] | undefined, countryCode: string) {
  if (!countries) return;

  if (countries.find((c) => c.countryCode === countryCode)) {
    return "otherRegion";
  } else {
    return "notRegistered";
  }
}

export function useIndirectTaxForm(props: IndirectTaxForm) {
  const user = useUserIdentity();
  const locale = useLocale();

  const formRef = useRef<HTMLFormElement>(null);

  const context = useParentValue<TaxContext>(TAX_FORM_CONTEXT_NAMESPACE);
  const [step, setStep] = useParent<string>(TAX_CONTEXT_NAMESPACE);

  const [connectImpactPartner, { loading: connectLoading }] =
    useMutation<ConnectPartnerResult>(CONNECT_PARTNER);
  const [completeImpactPartner, { loading: completeLoading }] =
    useMutation<CompletePartnerResult>(COMPLETE_PARTNER);
  const userForm = useParentValue<UserFormContext>(USER_FORM_CONTEXT_NAMESPACE);
  const {
    data: userData,
    refetch,
    errors: userError,
  } = useParentQueryValue<UserQuery>(USER_QUERY_NAMESPACE);
  const { data: _countriesRes, loading: countriesLoading } =
    useParentQueryValue<CountriesQuery>(COUNTRIES_QUERY_NAMESPACE);

  const intlLocale = locale?.replace("_", "-") || "en";

  const _countries = useMemo(
    () =>
      _countriesRes?.impactPayoutCountries?.data?.map((country) =>
        getCountryObj({ countryCode: country.countryCode, locale: intlLocale })
      ),
    [_countriesRes?.impactPayoutCountries?.data]
  );

  const [loading, setLoading] = useState(false);
  const [formState, setFormState] = useState<Record<string, any>>({});
  const [errors, setErrors] = useState({});
  const [countrySearch, setCountrySearch] = useState("");
  const [filteredCountries, setFilteredCountries] = useState(_countries || []);

  const [option, setOption] = useState<
    "hstCanada" | "otherRegion" | "notRegistered"
  >("notRegistered");

  const publisher = userData?.user?.impactConnection?.publisher;

  useEffect(() => {
    // reset redirect hash
    window.location.hash = "";
  }, []);

  useEffect(() => {
    if (!publisher?.taxInformation?.indirectTaxCountryCode) return;

    const _option = getOption(
      _countries,
      publisher.taxInformation.indirectTaxCountryCode
    );
    setOption(_option);
  }, [publisher, _countries]);

  useEffect(() => {
    if (countrySearch.trim() === "") {
      setFilteredCountries(_countries || []);
    } else {
      setFilteredCountries(
        _countries?.filter((c) =>
          c.displayName.toLowerCase().includes(countrySearch.toLowerCase())
        ) || []
      );
    }
  }, [countrySearch, _countries]);

  useEffect(() => {
    const user = userData?.user;
    if (!user) return;

    if (user.impactConnection?.publisher?.taxInformation) {
      setFormState({
        province:
          user.impactConnection.publisher.taxInformation.indirectTaxRegion,
        subRegion:
          user.impactConnection.publisher.taxInformation.indirectTaxRegion,
        hasQst:
          !!user.impactConnection.publisher.taxInformation.additionalTaxId,
        qstNumber:
          user.impactConnection.publisher.taxInformation.additionalTaxId,
        hasSubRegionTaxNumber:
          !!user.impactConnection.publisher.taxInformation.withholdingTaxId,
        subRegionTaxNumber:
          user.impactConnection.publisher.taxInformation.withholdingTaxId,
        selectedRegion:
          user.impactConnection.publisher.taxInformation.indirectTaxCountryCode,
        indirectTaxNumber:
          user.impactConnection.publisher.taxInformation.indirectTaxId,
      });
    } else {
      setFormState({
        selectedRegion: user?.countryCode || userForm?.countryCode,
      });
    }
  }, [userData, userForm]);

  const onFormChange = (field: string, e: CustomEvent) => {
    const value = e.detail?.item?.__value;
    if (!value) console.error("Could not detect select change");
    setFormState((p) => ({ ...p, [field]: value }));
  };

  async function connectPartner(formData) {
    const vars = {
      user: {
        id: user.id,
        accountId: user.accountId,
      },
      firstName: userForm.firstName,
      lastName: userForm.lastName,
      countryCode: userForm.countryCode,
      currency: userForm.currency,
      address: userForm.address,
      city: userForm.city,
      state: userForm.state,
      postalCode: userForm.postalCode,
      phoneNumber: userForm.phoneNumber,
      phoneNumberCountryCode: userForm.phoneNumberCountryCode,
      indirectTaxCountryCode: formData.selectedRegion,
      indirectTaxRegion: formData.province || formData.subRegion,
      indirectTaxId: formData.indirectTaxNumber,
      additionalTaxId: formData.qstNumber,
      withholdingTaxId: formData.subRegionTaxNumber,
    } as ImpactConnectionInput;

    // If the partner has already been started call completeImpactConnection
    // to fill in the remaining details. Otherwise create from scratch.

    let result = null;
    let connectionResult;
    if (userData?.user?.impactConnection?.connectionStatus === "STARTED") {
      result = await completeImpactPartner({
        vars,
      });
      connectionResult = (result as CompletePartnerResult)
        ?.completeImpactConnection;
    } else {
      result = await connectImpactPartner({
        vars,
      });
      connectionResult = (result as ConnectPartnerResult)
        ?.createImpactConnection;
    }

    if (!result || (result as Error)?.message) throw new Error();
    if (!connectionResult?.success) {
      // Output backend errors to console for now
      console.error(
        "Failed to create Impact connection: ",
        connectionResult?.validationErrors
      );

      throw new Error();
    }

    await refetch();

    const resultPublisher = connectionResult?.user?.impactConnection?.publisher;

    const hasValidCurrentDocument =
      validTaxDocument(resultPublisher?.requiredTaxDocumentType) &&
      resultPublisher?.currentTaxDocument;

    // Fire form change event
    window.dispatchEvent(new Event(TAX_FORM_UPDATED_EVENT_KEY));

    return {
      resultPublisher,
      hasValidCurrentDocument,
    };
  }

  const onSubmit = async (event: any) => {
    if (!option) {
      setErrors({ taxDetails: true });
      return;
    }

    let formData: Record<string, string> = { taxOption: option };
    let validationErrors: Record<string, string> = {};

    const controls = event.target.getFormControls();

    controls.forEach((control) => {
      if (!control.name || !control.id) return;
      if (option === "notRegistered") return; // Don't include fields for notRegistered option

      const key = control.name;
      const value = control.value;
      JSONPointer.set(formData, key, value);

      if (control.required && !value) {
        JSONPointer.set(validationErrors, key, true);
      }
    });

    setErrors(validationErrors);
    if (Object.keys(validationErrors).length) {
      return;
    }

    setLoading(true);
    try {
      const { resultPublisher, hasValidCurrentDocument } = await connectPartner(
        formData
      );

      if (
        resultPublisher?.requiredTaxDocumentType &&
        !hasValidCurrentDocument
      ) {
        // Go to docusign form
        setStep("/3");
      } else {
        if (resultPublisher?.brandedSignup) {
          // Go to banking information form
          setStep("/4");
        } else {
          // Go right to the dashboard
          setStep("/dashboard");
        }
      }
    } catch (e) {
      setErrors({ general: true });
    } finally {
      setLoading(false);
    }
  };

  const onBack = () => {
    setStep(context.overrideBackStep || "/1");
  };

  return {
    states: {
      step: step?.replace("/", ""),
      hideSteps: context.hideSteps,
      disabled:
        loading || countriesLoading || connectLoading || completeLoading,
      loading: loading || connectLoading || countriesLoading || completeLoading,
      isPartner: !!userData?.user?.impactConnection?.publisher,
      isPartnerLegacy:
        !!userData?.user?.impactConnection?.publisher &&
        userData?.user?.impactConnection?.connectionStatus !== "STARTED",
      email:
        userForm?.email ||
        (userData?.user?.managedIdentity?.emailVerified
          ? userData.user.managedIdentity.email
          : userData?.user?.email),
      loadingError: !!userError?.message,
      formState: {
        checked: option,
        errors,
      },
    },
    callbacks: {
      onBack,
      onSubmit,
      onFormChange,
      onChange: setOption,
      setCountrySearch,
      onQstToggle: () => setFormState((p) => ({ ...p, hasQst: !p.hasQst })),
      onSpainToggle: () =>
        setFormState((p) => ({
          ...p,
          hasSubRegionTaxNumber: !p.hasSubRegionTaxNumber,
        })),
    },
    data: {
      esRegions: INDIRECT_TAX_SPAIN_REGIONS,
      countries: filteredCountries,
      allCountries: _countries,
      provinces: INDIRECT_TAX_PROVINCES,
    },
    text: props.getTextProps(),
    refs: {
      formRef,
    },
    slotProps: {
      formState: {
        ...formState,
        errors,
      } as IndirectDetailsSlotViewProps["states"]["formState"],
    },
  };
}

export type UseIndirectTaxFormResult = ReturnType<typeof useIndirectTaxForm>;
