"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { profile } from "@/content/profile";

export function ContactForm() {
  const [name, setName] = useState("");
  const [from, setFrom] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !from.trim() || !message.trim()) {
      setError("Add your name, email, and a short note so the message is worth sending.");
      setSent(false);
      return;
    }

    const subject = encodeURIComponent(`Portfolio note from ${name.trim()}`);
    const body = encodeURIComponent(`${message.trim()}\n\n— ${name.trim()} (${from.trim()})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setError(null);
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-1.5 text-sm">
          <span>Name</span>
          <Input
            name="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Your name"
            autoComplete="name"
          />
        </label>
        <label className="space-y-1.5 text-sm">
          <span>Email</span>
          <Input
            type="email"
            name="email"
            value={from}
            onChange={(event) => setFrom(event.target.value)}
            placeholder="you@company.com"
            autoComplete="email"
          />
        </label>
      </div>
      <label className="block space-y-1.5 text-sm">
        <span>Message</span>
        <Textarea
          name="message"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="A role, a project, or a question."
          rows={5}
        />
      </label>
      {error ? (
        <p className="text-sm text-destructive" role="alert">
          {error}
        </p>
      ) : null}
      {sent ? (
        <p className="flex items-center gap-2 text-sm text-muted-foreground" role="status">
          <CheckCircle2 className="size-4 text-primary" />
          Your mail app should open with the note ready to send.
        </p>
      ) : null}
      <Button type="submit" size="lg">
        Send a note
        <Send data-icon="inline-end" />
      </Button>
    </form>
  );
}
