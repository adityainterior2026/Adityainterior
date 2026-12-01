import { ScrollAnimations } from "@/components/scroll-animations";
import { Reveal } from "@/components/reveal";
import { useEffect, useId, useState, type FormEvent, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowDownRight, ArrowRight, Menu, MessageCircle, Phone, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { businessConfig, whatsappLink } from "@/lib/furniture-data";
import { services } from "@/lib/service-data";
import brandLogo from "@/assets/aditya-furniture-logo.webp";

const WEB3FORMS_ACCESS_KEY = "a2c06e00-c204-48d1-8e35-a478e9c2eec8";
const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

type InquiryField = {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
  options?: string[];
  placeholder?: string;
};

export function normalizeIndianPhoneInput(rawValue: string) {
  let digits = rawValue.replace(/\D/g, "");
  if (digits.startsWith("91") && digits.length > 10) digits = digits.slice(2);
  return digits.slice(0, 10);
}

export function validateInquiryField(field: InquiryField, rawValue: FormDataEntryValue | null) {
  const value = typeof rawValue === "string" ? rawValue.trim() : "";

  if (field.required && !value) return `${field.label} is required.`;
  if (!value) return "";

  if (field.name === "name") {
    if (value.length < 2 || value.length > 80) return "Enter a name between 2 and 80 characters.";
    if (!/^[\p{L}][\p{L}\s.'-]*$/u.test(value)) {
      return "Enter a valid name using letters, spaces, apostrophes or hyphens.";
    }
  }

  if (field.type === "tel") {
    const digits = value.replace(/\D/g, "");
    if (!/^[+\d\s()-]+$/.test(value) || !/^(?:91)?[6-9]\d{9}$/.test(digits)) {
      return "Enter a valid 10-digit Indian mobile number.";
    }
  }

  if (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(value)) {
    return "Enter a valid email address.";
  }

  if (field.type === "textarea" && field.required && value.length < 10) {
    return `${field.label} must be at least 10 characters.`;
  }

  if (field.type === "textarea" && value.length > 1500) {
    return `${field.label} must be 1,500 characters or fewer.`;
  }

  if (field.type === "number" && (!Number.isFinite(Number(value)) || Number(value) < 1)) {
    return `${field.label} must be greater than zero.`;
  }

  return "";
}

const allNavItems = [
  ["Home", "/"],
  ["Our story", "/about"],
  ["Services", "/collections"],
  ["Custom Furniture", "/custom-furniture"],
  ["Inspiration", "/projects"],
  ["Project Enquiry", "/wholesale"],
  ["Contact", "/contact"],
] as const;
const navItems = allNavItems.filter(
  ([, path]) => businessConfig.wholesaleEnabled || path !== "/wholesale",
);

export function SiteHeader() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <header className={`site-header ${scrolled || menuOpen ? "site-header-scrolled" : ""}`}>
      <div className="section-wrap header-inner">
        <Link to="/" className="brand-lockup">
          <img className="brand-mark" src={brandLogo} alt="" width="52" height="52" />
          <span className="brand-wordmark">
            <strong>ADITYA</strong>
            <small>FURNITURE & INTERIOR</small>
          </span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map(([label, to]) =>
            to === "/collections" ? (
              <div className="nav-collection" key={to}>
                <Link
                  to={to}
                  className="nav-link"
                  aria-current={pathname === to ? "page" : undefined}
                >
                  {label}
                </Link>
                <div className="mega-menu" aria-label="Interior services">
                  {services.map((service) => (
                    <Link
                      key={service.id}
                      to="/services/$serviceId"
                      params={{ serviceId: service.id }}
                    >
                      {service.name}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={to}
                to={to}
                className="nav-link"
                aria-current={pathname === to ? "page" : undefined}
              >
                {label}
              </Link>
            ),
          )}
        </nav>
        <Button asChild size="sm" className="header-inquiry">
          <a
            href={whatsappLink(
              "Hello, I would like to enquire about Aditya Furniture and Interior.",
            )}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle /> <span>Enquire</span>
          </a>
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="mobile-menu-button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X /> : <Menu />}
        </Button>
      </div>
      {menuOpen && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {navItems.map(([label, to]) => (
            <Link key={to} to={to} aria-current={pathname === to ? "page" : undefined}>
              {label}
              <ArrowRight size={16} />
            </Link>
          ))}
          <a
            href={whatsappLink(
              "Hello, I would like to enquire about Aditya Furniture and Interior.",
            )}
            target="_blank"
            rel="noreferrer"
          >
            Start an enquiry <MessageCircle size={16} />
          </a>
        </nav>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="section-wrap footer-main">
        <div className="footer-brand">
          <Link to="/" className="footer-wordmark">
            <img className="footer-logo" src={brandLogo} alt="" width="72" height="72" />
            <span className="footer-wordmark-copy">
              ADITYA<small>FURNITURE &amp; INTERIOR</small>
            </span>
          </Link>
          <p>Manufacturer of total home interior furniture with complete end-to-end solutions.</p>
          <a
            className="footer-contact"
            href={whatsappLink(
              "Hello, I would like to speak with the Aditya Furniture and Interior team.",
            )}
            target="_blank"
            rel="noreferrer"
          >
            Start a conversation <ArrowRight size={15} />
          </a>
        </div>
        <div className="footer-column">
          <span className="eyebrow">Explore</span>
          <Link to="/about">Our story</Link>
          <Link to="/collections">Services</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/contact">Visit & contact</Link>
        </div>
        <div className="footer-column">
          <span className="eyebrow">For every space</span>
          <Link to="/collections" search={{ category: "Sofas & Seating" }}>
            Sofas & seating
          </Link>
          <Link to="/collections" search={{ category: "Beds & Bedroom" }}>
            Beds & bedroom
          </Link>
          <Link to="/custom-furniture">Made to order</Link>
          <Link to="/wholesale">Project enquiry</Link>
        </div>
        <div className="footer-note">
          <span className="eyebrow">Visit the showroom</span>
          <p>{businessConfig.address}</p>
          <p>
            Open {businessConfig.businessHours}
            <br />
            Closed every {businessConfig.closedDay}
          </p>
          <Link to="/contact" className="footer-contact">
            Plan a visit <ArrowRight size={15} />
          </Link>
        </div>
      </div>
      <div className="section-wrap footer-bottom">
        <span>
          © {new Date().getFullYear()} {businessConfig.name}
        </span>
        <span>
          <a href={businessConfig.phoneNumbers[0].href}>{businessConfig.phoneNumbers[0].label}</a>
          {" / "}
          <a href={businessConfig.phoneNumbers[1].href}>{businessConfig.phoneNumbers[1].label}</a>
        </span>
        <a href={`mailto:${businessConfig.email}`}>{businessConfig.email}</a>
        <a
          href={whatsappLink("Hello, Aditya Furniture and Interior.")}
          target="_blank"
          rel="noreferrer"
        >
          WhatsApp enquiry
        </a>
        <a href="https://webakoof.com/" target="_blank" rel="noreferrer">
          Designed by Webakoof
        </a>
      </div>
    </footer>
  );
}

function MobileActionBar() {
  const primaryPhone = businessConfig.phoneNumbers[0];

  return (
    <nav className="mobile-inquiry" aria-label="Quick contact">
      <a className="mobile-inquiry-call" href={primaryPhone.href}>
        <Phone aria-hidden="true" size={18} />
        <span>Call now</span>
      </a>
      <a
        className="mobile-inquiry-whatsapp"
        href={whatsappLink("Hello, I would like to enquire about Aditya Furniture and Interior.")}
        target="_blank"
        rel="noreferrer"
      >
        <MessageCircle aria-hidden="true" size={18} />
        <span>WhatsApp</span>
      </a>
    </nav>
  );
}

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main-content">{children}</main>
      <SiteFooter />
      <MobileActionBar />
      <ScrollAnimations />
    </>
  );
}

export function PageIntro({
  eyebrow,
  title,
  description,
  image,
}: {
  eyebrow: string;
  title: string;
  description: string;
  image?: string;
}) {
  return (
    <section
      className={`page-intro ${image ? "page-intro-image" : ""}`}
      style={
        image
          ? {
              backgroundImage: `linear-gradient(90deg, color-mix(in oklch, var(--charcoal) 78%, transparent), color-mix(in oklch, var(--charcoal) 12%, transparent)), url(${image})`,
            }
          : undefined
      }
    >
      <div className="section-wrap page-intro-inner">
        <span className="eyebrow">{eyebrow}</span>
        <h1 className="serif">{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  copy,
  linkText,
  linkTo,
}: {
  eyebrow: string;
  title: string;
  copy?: string;
  linkText?: string;
  linkTo?: string;
}) {
  return (
    <Reveal>
      <div className="section-heading">
        <div>
          <span className="eyebrow">{eyebrow}</span>
          <h2 className="serif">{title}</h2>
          {copy && <p>{copy}</p>}
        </div>
        {linkText && linkTo && (
          <Link to={linkTo} className="text-link">
            {linkText}
            <ArrowDownRight size={16} />
          </Link>
        )}
      </div>
    </Reveal>
  );
}

export function InquiryForm({
  title = "Tell us a little about it",
  fields,
  button = "Send enquiry",
}: {
  title?: string;
  fields: InquiryField[];
  button?: string;
}) {
  const formId = useId().replace(/:/g, "");
  const [status, setStatus] = useState<"idle" | "invalid" | "submitting" | "success" | "error">(
    "idle",
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const autocompleteFor = (name: string) => {
    if (name === "name") return "name";
    if (name === "phone") return "tel";
    if (name === "email") return "email";
    return undefined;
  };
  const validateOne = (field: InquiryField, value: FormDataEntryValue | null) => {
    const message = validateInquiryField(field, value);
    setErrors((current) => {
      if (current[field.name] === message) return current;
      const next = { ...current };
      if (message) next[field.name] = message;
      else delete next[field.name];
      return next;
    });
    return message;
  };
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const validationErrors = Object.fromEntries(
      fields
        .map((field) => [field.name, validateInquiryField(field, form.get(field.name))] as const)
        .filter(([, message]) => Boolean(message)),
    );

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus("invalid");
      const firstInvalidName = fields.find((field) => validationErrors[field.name])?.name;
      if (firstInvalidName) {
        formElement.querySelector<HTMLElement>(`[name="${firstInvalidName}"]`)?.focus();
      }
      return;
    }

    setErrors({});
    for (const [name, value] of form.entries()) {
      if (typeof value === "string") form.set(name, value.trim());
    }
    form.append("access_key", WEB3FORMS_ACCESS_KEY);
    form.append("subject", `New website enquiry: ${title}`);
    form.append("from_name", "Aditya Furniture and Interior Website");

    setStatus("submitting");
    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        body: form,
      });
      const result = (await response.json()) as { success?: boolean };
      if (!response.ok || !result.success) throw new Error("Web3Forms submission failed");

      formElement.reset();
      setErrors({});
      setStatus("success");
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };
  return (
    <form className="inquiry-form" onSubmit={submit} noValidate>
      <input
        type="checkbox"
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{ display: "none" }}
      />
      <h3 className="serif">{title}</h3>
      <div className="form-grid">
        {fields.map((field) => {
          const errorId = `${formId}-${field.name}-error`;
          const inputProps = {
            "aria-invalid": Boolean(errors[field.name]),
            "aria-describedby": errors[field.name] ? errorId : undefined,
            onBlur: (
              event: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
            ) => validateOne(field, event.currentTarget.value),
            onChange: (
              event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
            ) => {
              let value = event.currentTarget.value;
              if (field.type === "tel") {
                value = normalizeIndianPhoneInput(value);
                event.currentTarget.value = value;
              }
              if (errors[field.name] || (field.type === "tel" && value.length === 10)) {
                validateOne(field, value);
              }
              if (status !== "idle" && status !== "submitting") setStatus("idle");
            },
          };

          return (
            <label
              key={field.name}
              className={field.type === "textarea" ? "field field-wide" : "field"}
            >
              <span>
                {field.label}
                {field.required && <i aria-hidden="true"> *</i>}
              </span>
              {field.options ? (
                <select name={field.name} required={field.required} defaultValue="" {...inputProps}>
                  <option value="" disabled>
                    Select one
                  </option>
                  {field.options.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
              ) : field.type === "textarea" ? (
                <textarea
                  name={field.name}
                  required={field.required}
                  placeholder={field.placeholder}
                  rows={4}
                  maxLength={1500}
                  {...inputProps}
                />
              ) : (
                <input
                  name={field.name}
                  type={field.type || "text"}
                  autoComplete={autocompleteFor(field.name)}
                  inputMode={field.type === "tel" ? "numeric" : undefined}
                  min={field.type === "number" ? 1 : undefined}
                  maxLength={
                    field.type === "tel"
                      ? 16
                      : field.name === "name"
                        ? 80
                        : field.type === "email"
                          ? 254
                          : 120
                  }
                  pattern={field.type === "tel" ? "[6-9][0-9]{9}" : undefined}
                  title={field.type === "tel" ? "Enter a 10-digit Indian mobile number" : undefined}
                  required={field.required}
                  placeholder={
                    field.placeholder ||
                    (field.type === "tel" ? "10-digit mobile number" : undefined)
                  }
                  {...inputProps}
                />
              )}
              <small
                id={errorId}
                className="field-error"
                role={errors[field.name] ? "alert" : undefined}
                aria-hidden={!errors[field.name]}
              >
                {errors[field.name] || "\u00a0"}
              </small>
            </label>
          );
        })}
      </div>
      <div className="form-submit">
        <Button type="submit" disabled={status === "submitting"}>
          {status === "submitting" ? "Sending..." : button}
          <ArrowRight />
        </Button>
        <p aria-live="polite" role={status === "error" ? "alert" : undefined}>
          {status === "success"
            ? "Thank you. Your enquiry has been sent to our team."
            : status === "invalid"
              ? "Please correct the highlighted fields before sending your enquiry."
              : status === "error"
                ? "We could not send your enquiry. Please try again or contact us on WhatsApp."
                : "Send your details and our team will contact you about your project."}
        </p>
      </div>
    </form>
  );
}

export function WhatsAppButton({
  children = "Enquire on WhatsApp",
  message,
  outline = false,
}: {
  children?: ReactNode;
  message: string;
  outline?: boolean;
}) {
  return (
    <Button asChild variant={outline ? "outline" : "default"}>
      <a href={whatsappLink(message)} target="_blank" rel="noreferrer">
        <MessageCircle />
        {children}
      </a>
    </Button>
  );
}
