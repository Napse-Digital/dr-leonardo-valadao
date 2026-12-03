# Taste Skill — redesign plan

## Facts from the supplied project
- Service: medical consultations by Dr. Leonardo Valadão.
- Existing professional credential: CRM 278975.
- Two modalities: domiciliary and online; online is described as video call.
- Existing copy describes active listening, humanized care and clear guidance.
- Supplied assets contain the physician's own portraits in a white coat and scrubs, plus an approved logo.
- No verified phone, WhatsApp URL, email, clinic address, schedule, price, testimonial or patient photograph was supplied.
- Existing WhatsApp-style buttons and form do not have a verified destination.
- Existing legal copy says the website is informational and directs emergencies to urgent care.

## Voice
**Facts only.** Direct and restrained. No invented specialty, clinical outcome, response-time promise, service area, availability, price or patient story.

## Taste Skill deal
- Page kind: service; site kind: other.
- Hero: split, dealt from the service pool with photo and ground. The hard fact on screen one is the two consultation modalities.
- Brand colours retained: paper #f4f5f0, ink #064448, accent #00a88e, surface #e6eeea, deep #073d40.
- Type: Newsreader display + Hanken Grotesk text, both from the Taste Skill type library.
- Navigation: nav-split. Footer: footer-columns. Close: close-type. Rhythm: space. Button: solid. Mark: ring.
- Moment: word-highlight in one statement section. No parallax, loop, shader, WebGL or scroll-jacking.

## Section plan
1. Hero — medical consultation at home or online; own doctor portrait; one screen.
2. Modalities — explain domiciliary and online consultations separately; two distinct own photographs.
3. Statement — modality selection considers the need presented; one word-highlight moment.
4. About — identify the physician and retain only the supplied biography; own portrait.
5. Process — first contact, initial orientation, scheduling, consultation.
6. Appointment — collect name, contact and modality only; booking destination remains a documented stand-in.
7. Footer — professional identity and the existing legal/emergency disclaimer.

## Production inputs still missing
- Replace agendamento@drleonardo.example with a verified receiving address or booking endpoint.
- Confirm whether WhatsApp is the preferred contact channel and provide its verified URL.
- Confirm CRM 278975 and any service-area, schedule, price or clinical-scope details before adding them.
- Confirm canonical domain and social profile URLs.

## Exceptions
- CRM 278975 is retained as a professional credential from the original site, not a company/VAT registration number.
- No stock or external photographs are used. The current branch temporarily references the existing Vercel deployment's own assets; they must be copied into this repository before the old deployment is retired.
- The .example mail destination is a non-production stand-in and is not printed on the page.
