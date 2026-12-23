/**
 * Google reviews, word for word (spelling included), from the screenshots sent on 24 Dec 2026.
 * Google only says "5 months ago", so each month is worked out from that and may be one out.
 *
 *   link   the review's own address: its three-dot menu on Google Maps, then "Share review"
 *   photo  goes in public/media as review-<name>.jpg, e.g. review-mathew-manuel.jpg
 */
export type Review = { name: string; when: string; stars: number; text: string; link?: string };

export const reviews: Review[] = [
  {
    name: "Divya Lakshmi", when: "May 2026", stars: 5, link: "https://maps.app.goo.gl/h1F5eXBkjG5FJ5fTA",
    text: "I had a half broken tooth and got it fixed here recently. The treatment was done really well and the doctor explained everything clearly and made me feel comfortable throughout the process. Now my tooth looks completely natural and I’m totally satisfied with the result. The clinic was clean, the staff were friendly, and the overall experience was great. Highly recommended for anyone looking for quality dental treatment!",
  },
  {
    name: "Dicky John", when: "July 2026", stars: 5, link: "https://maps.app.goo.gl/oEdW9Vyh6otZ4Lg76",
    text: "Getting dental prosthetics can be daunting, but the team here made it an excellent experience. The new crown was made perfectly well and fits seamlessly. The precision and expertise shown by the dentist were top-notch. Thank you for the wonderful care and perfect results.",
  },
  {
    name: "Mathew Manuel", when: "July 2026", stars: 5, link: "https://maps.app.goo.gl/pPW5iKcSPM4c4TYF6",
    text: `I had my wisdom tooth extraction done at CR Dental Clinic Alapakkam, and I had a really good experience with the entire team. Mine was a very difficult extraction that took almost 2 hours, but they handled the entire procedure with great care and patience.

A special thanks to Dr. Suganthi, who performed the surgery. Despite the long and difficult procedure, she kept explaining what was happening throughout and constantly reassured me, which really helped me stay calm and comfortable.

I also want to sincerely thank Dr. Keerthana for the care and attention she showed throughout my recovery. She regularly followed up with me over calls to check how I was doing, even when I took some time to respond and get back. She also helped me with the removal of my stitches and made the recovery process much more comfortable. I truly appreciate her patience, concern, and the effort she took to make sure I was doing alright.

Thank you to Dr. Vijaikrishnan and the entire team at CR Dental Clinic for the excellent care and support. I would definitely recommend CR Dental Clinic to anyone looking for skilled doctors who genuinely care about their patients.`,
  },
  {
    name: "Syed Basheer", when: "April 2026", stars: 5, link: "https://maps.app.goo.gl/hPp6397Tia9Mma6A9",
    text: "Excellent dental care! Dr. Vijay Krishnan and Dr. Keerthana were gentle, friendly, and always concerned about my comfort. The entire process of root canal treatment in CR Dental Care was handled professionally, and I’m very happy with the outcome.I would highly recommend this clinic to anyone looking for quality dental care.",
  },
  {
    name: "Saradha Bhaskaran", when: "July 2026", stars: 5, link: "https://maps.app.goo.gl/1xFuLMkAUz7E6Zbc7",
    text: "Vijay sir is our family doctor. For my in laws, my husband and brother. We have taken a lot of services like root canal, crown, braces, retainers, scaling, and implant for my in laws. It gained lot of popularity in this area and the doctor continue to provide the same quality work for all the patients. He is so compassionate and pays heed to the small reaction during the procedure and explanation. Thanks vijay sir, suganthi madam and keerthana mam",
  },
  {
    name: "Elvis Clinton", when: "February 2026", stars: 5, link: "https://maps.app.goo.gl/XygcT2vJiQWMNXHc8",
    text: `I had an excellent experience at CR Dental Care for my crown treatment. The entire process was smooth, professional, and completely comfortable. Dr. Vijaykrishnan did a fantastic job—he was very patient, explained every step clearly, and made sure I was comfortable throughout the procedure.
A special mention to Assistant Dr. Keerthana, who was extremely kind, attentive, and supportive during my visits. Together, they made the experience stress-free and reassuring.
The crown fits perfectly and looks very natural. The clinic is clean, well-organized, and the staff is friendly and efficient. I’m very happy with the quality of care and would highly recommend CR Dental Care to anyone looking for excellent dental treatment.`,
  },
  {
    name: "Manoj Raj", when: "April 2026", stars: 5, link: "https://maps.app.goo.gl/KqdM4PfrzSQ2yFG1A",
    text: `Had a great experience at CR Dental Care, Chennai. I visited with a tooth infection, and Mr. Vijay Krishnan sir carefully diagnosed the issue and clearly explained the entire treatment process.

The treatment was handled very professionally, and I really appreciated the follow-up calls after each visit and the appointment reminders they showed genuine care. Dr. Keerthana mam was also very supportive and attentive throughout the treatment.

They even brought in a specialist during the sessions, which gave me a lot of confidence. Now I’m completely fine and pain-free.

Overall, a very reassuring and well-managed experience. Highly recommended!`,
  },
  {
    name: "Mala Amarnath", when: "August 2026", stars: 5, link: "https://maps.app.goo.gl/dgV1NCbdrm1Zs1dc9",
    text: `I went to two dentists for my dental problem but they did not give me proper treatment. Then a doctor named Mr.Vijay put a very beautiful teeth cap on me. All the doctors and assistants working there took good care of me. Thanks to everyone.

Thank you so much CR Dental care
Regards
Mala`,
  },
  {
    name: "Saranya M", when: "June 2026", stars: 5, link: "https://maps.app.goo.gl/T5kweqJPsZTxmwnz7",
    text: `I recently visited CR Dental Care for severe tooth decay, pain, and sensitivity. The dentist carefully examined my condition and provided excellent treatment. After the treatment, my pain and sensitivity were completely gone, and I am now feeling much better.
My mother also visited the clinic for a similar dental issue. The doctor explained the treatment options clearly and recommended a root canal as the best solution. The treatment was done professionally at a reasonable cost, and she had a very positive experience.
The staff were friendly, the clinic was clean, and the overall service was excellent. Highly recommended for anyone looking for quality, affordable, and trustworthy dental care. 😊

"Thanks to Dr. Vijayakrishanan and team for the excellent care. Highly recommended!"`,
  },
  {
    name: "Jayaprakash Sankar", when: "March 2026", stars: 5, link: "https://maps.app.goo.gl/QsdwVm2fwMgMrpCEA",
    text: `I recently had my root canal treatment and new crown fixing at CR Dental Care, and I am extremely satisfied with the treatment. Dr. Vijayakrishanan and Dr. Keerthana were very professional, patient, and caring throughout the entire procedure. They explained everything clearly and made sure I was comfortable at every step.
The root canal was smooth and painless, and the new crown fits perfectly and looks very natural. The clinic is clean, well-maintained, and has a very friendly atmosphere. I truly appreciate their excellent dental care and highly recommend CR Dental Care to anyone looking for quality treatment.`,
  },
  {
    name: "Dinesh Nataraj", when: "August 2026", stars: 5, link: "https://maps.app.goo.gl/Mg7pxXLkSRjNuX1K8",
    text: "I had a very good experience with the dental treatment. The doctor Mr.C.Vijai Krishnan was very friendly, patient, and explained the procedure clearly. The treatment was done professionally and I am very satisfied with the results. Highly recommended!”",
  },
  {
    name: "Meenakshi Sundari", when: "September 2026", stars: 5, link: "https://maps.app.goo.gl/KpTn9wnRv99Hx2jAA",
    text: "Dr Keerthana is very friendly and treatment was good. They understand the patient need and treat with utmost care . They ensure of the appointment booked by calling the patient.",
  },
  {
    name: "Krithika S", when: "July 2026", stars: 5, link: "https://maps.app.goo.gl/Bqczy7kqwLQXeFpr8",
    text: "Excellent services by both doctor and nurse... Friendly experience and great care given... Must visit for all dental issue",
  },
  {
    name: "Pravi Balraj", when: "July 2026", stars: 5, link: "https://maps.app.goo.gl/5CTFjEThV8RNk9z3A",
    text: "Had a root canal in CR Dental clinic, service is very good and they are following up on every checkup and the service this great. Comparatively affordable on tooth caps.",
  },
  { name: "Adithya Venugopal", when: "October 2026", stars: 4, link: "https://maps.app.goo.gl/1Jh3hgBQfZ79SR2V7", text: "Great experience with the doctors here" },
];
