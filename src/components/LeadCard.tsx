"use client";

import { useState, type FormEvent } from "react";
import { BUSINESS, smsHref, telHref } from "@/content/business";

const URGENCY = [
  "Emergency: stinging or bees indoors",
  "Today if possible",
  "This week",
  "Just getting a quote",
] as const;

interface Lead {
  name: string;
  phone: string;
  email: string;
  address: string;
  urgency: string;
  details: string;
}

const field = (form: FormData, key: string) => String(form.get(key) ?? "").trim();

/** Pre-filled text message so a visitor can send the details straight from their phone. */
function smsWithDetails(lead: Lead) {
  const body = [
    `Bee removal request from ${lead.name} (${lead.phone})`,
    lead.email && `Email: ${lead.email}`,
    lead.address && `Where: ${lead.address}`,
    `Urgency: ${lead.urgency}`,
    lead.details && `Details: ${lead.details}`,
  ]
    .filter(Boolean)
    .join("\n");
  return `${smsHref}?&body=${encodeURIComponent(body)}`;
}

/**
 * Quote form in the template's lead-card style.
 * The client hasn't given a form email yet (BUSINESS.email is empty), so submitting never pretends
 * to send: it asks the visitor to call, or to text the details they typed with one tap.
 */
export function LeadCard({ id = "quote", heading = "Get Your Bee Removal Quote" }: { id?: string; heading?: string }) {
  const [lead, setLead] = useState<Lead | null>(null);
  const [error, setError] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    if (field(form, "company")) return; // honeypot
    const next: Lead = {
      name: field(form, "name"),
      phone: field(form, "phone"),
      email: field(form, "email"),
      address: field(form, "address"),
      urgency: field(form, "urgency") || "Not specified",
      details: field(form, "details"),
    };
    if (!next.name || next.phone.replace(/\D/g, "").length < 10) {
      setError("Please add your name and a phone number we can reach you on.");
      return;
    }
    setError("");
    setLead(next);
  }

  if (lead) {
    return (
      <div className="lead-card" id={id}>
        <div className="lead-done" role="status">
          <div className="done-ico" aria-hidden="true">
            🐝
          </div>
          <h2>Thanks, {lead.name.split(" ")[0]}. One more step.</h2>
          <p>
            Our online form isn&apos;t connected yet, so your details haven&apos;t been sent. The fastest way to reach
            us is a call. We answer 24/7.
          </p>
          <a className="btn btn-call" href={telHref}>
            📞 Call {BUSINESS.phone}
          </a>
          <a className="btn btn-honey" href={smsWithDetails(lead)}>
            💬 Text us these details
          </a>
          <p className="small" style={{ marginTop: 6 }}>
            Have a photo? Attach it to the text message.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="lead-card" id={id}>
      <span className="urgent-tag">Emergency? Call {BUSINESS.phone}, 24/7</span>
      <h2 className="lead-h">{heading}</h2>
      <p className="formsub">Tell us where the bees are. We answer 24 hours a day, 365 days a year.</p>
      <form onSubmit={onSubmit} noValidate>
        <div className="row2">
          <div className="field">
            <label htmlFor={`${id}-name`}>Your name</label>
            <input id={`${id}-name`} name="name" autoComplete="name" placeholder="Your name" required />
          </div>
          <div className="field">
            <label htmlFor={`${id}-phone`}>Phone</label>
            <input id={`${id}-phone`} name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="(561) 000-0000" required />
          </div>
        </div>
        <div className="field">
          <label htmlFor={`${id}-email`}>
            Email <span className="opt">(optional)</span>
          </label>
          <input id={`${id}-email`} name="email" type="email" autoComplete="email" placeholder="you@email.com" />
        </div>
        <div className="field">
          <label htmlFor={`${id}-address`}>
            Where are the bees? <span className="opt">(address or city)</span>
          </label>
          <input id={`${id}-address`} name="address" autoComplete="street-address" placeholder="Street, city or ZIP where the bees are" />
        </div>
        <div className="field">
          <label htmlFor={`${id}-urgency`}>How urgent is it?</label>
          <select id={`${id}-urgency`} name="urgency" defaultValue="">
            <option value="" disabled>
              Select...
            </option>
            {URGENCY.map((u) => (
              <option key={u}>{u}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor={`${id}-details`}>
            What are you seeing? <span className="opt">(optional)</span>
          </label>
          <textarea
            id={`${id}-details`}
            name="details"
            placeholder="e.g. bees going in and out of the soffit above the garage"
          />
        </div>
        <input className="hp" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <button type="submit" className="btn btn-honey btn-lg form-submit">
          Get My Quote
        </button>
        {error && (
          <p className="form-msg" role="alert">
            {error}
          </p>
        )}
        <p className="form-note">Prefer to talk? Call {BUSINESS.phone}, answered 24/7.</p>
      </form>
    </div>
  );
}
