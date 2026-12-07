'use client';

import { useState } from 'react';
import { TOPICS } from '../lib/topics';

const EMAIL = 'anchorforgedigital@gmail.com';

type FieldErrors = { name?: string; email?: string; message?: string };

export default function ContactForm() {
	const [name, setName] = useState('');
	const [senderEmail, setSenderEmail] = useState('');
	const [topic, setTopic] = useState<string>(TOPICS[0]);
	const [message, setMessage] = useState('');
	const [fax, setFax] = useState('');
	const [submitted, setSubmitted] = useState(false);
	const [submitting, setSubmitting] = useState(false);
	const [error, setError] = useState('');
	const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

	async function submitForm(event: React.FormEvent<HTMLFormElement>) {
		event.preventDefault();
		setError('');

		const errors: FieldErrors = {};
		if (!name.trim()) errors.name = 'Write the name to reply to.';
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail.trim()))
			errors.email = 'That email looks incomplete. Write it as name@example.com.';
		if (!message.trim()) errors.message = 'Write a line or two about what you need.';
		setFieldErrors(errors);
		if (Object.keys(errors).length > 0) {
			const first = Object.keys(errors)[0];
			document.getElementById(`contact-${first}`)?.focus();
			return;
		}

		setSubmitting(true);
		setSubmitted(false);

		try {
			const response = await fetch('/api/contact', {
				method: 'POST',
				headers: { 'content-type': 'application/json' },
				body: JSON.stringify({ name, email: senderEmail, topic, message, fax })
			});
			const result: { error?: string } = await response.json();

			if (!response.ok) throw new Error(result.error);
			setSubmitted(true);
			setName('');
			setSenderEmail('');
			setMessage('');
			setFax('');
		} catch (requestError) {
			setError(
				requestError instanceof Error && requestError.message
					? requestError.message
					: `The message did not send. Email ${EMAIL} instead.`
			);
		} finally {
			setSubmitting(false);
		}
	}

	return (
		<section id="contact" className="contact" aria-labelledby="contact-h">
			<div className="container grid">
				<div className="contact__head">
					<h2 id="contact-h">Write to Anchorforge</h2>
					<p className="lead">Product help, partnerships or press.</p>
					<p className="contact__mail">
						Or email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
					</p>
				</div>

				<form className="form" onSubmit={submitForm} noValidate>
					<div className="form__row">
						<label>
							Name
							<input
								id="contact-name"
								required
								autoComplete="name"
								value={name}
								onChange={(event) => setName(event.target.value)}
								aria-invalid={fieldErrors.name ? true : undefined}
								aria-describedby={fieldErrors.name ? 'name-error' : undefined}
							/>
							{fieldErrors.name && (
								<span id="name-error" className="form__error">
									{fieldErrors.name}
								</span>
							)}
						</label>
						<label>
							Email
							<input
								id="contact-email"
								type="email"
								required
								autoComplete="email"
								value={senderEmail}
								onChange={(event) => setSenderEmail(event.target.value)}
								aria-invalid={fieldErrors.email ? true : undefined}
								aria-describedby={fieldErrors.email ? 'email-error' : undefined}
							/>
							{fieldErrors.email && (
								<span id="email-error" className="form__error">
									{fieldErrors.email}
								</span>
							)}
						</label>
					</div>
					<label>
						What it is about
						<select value={topic} onChange={(event) => setTopic(event.target.value)}>
							{TOPICS.map((item) => (
								<option key={item} value={item}>
									{item}
								</option>
							))}
						</select>
					</label>
					<label>
						Message
						<textarea
							id="contact-message"
							required
							rows={5}
							value={message}
							onChange={(event) => setMessage(event.target.value)}
							aria-invalid={fieldErrors.message ? true : undefined}
							aria-describedby={fieldErrors.message ? 'message-error' : undefined}
						/>
						{fieldErrors.message && (
							<span id="message-error" className="form__error">
								{fieldErrors.message}
							</span>
						)}
					</label>
					{/* Honeypot: hidden from people, left empty by them; bots fill it */}
					<div className="form__trap" aria-hidden="true">
						<label htmlFor="fax">Fax</label>
						<input
							id="fax"
							name="fax"
							value={fax}
							onChange={(event) => setFax(event.target.value)}
							tabIndex={-1}
							autoComplete="off"
						/>
					</div>
					<div className="form__act">
						<button className="btn btn--primary" type="submit" disabled={submitting}>
							{submitting ? 'Sending' : 'Send the message'}
						</button>
						<p className="form__help" aria-live="polite">
							{submitted && 'Sent. The reply comes to the email above.'}
						</p>
					</div>
					{error && (
						<p className="form__error" role="alert">
							{error}
						</p>
					)}
				</form>
			</div>
		</section>
	);
}
