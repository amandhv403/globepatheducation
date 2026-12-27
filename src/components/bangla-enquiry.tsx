"use client";

import { whatsappLink } from "@/lib/whatsapp";

export function BanglaEnquiry({ detailed = false }: { detailed?: boolean }) {
  return (
    <form className="consultation-form" onSubmit={(event) => { event.preventDefault(); window.location.href = whatsappLink("বিদেশে পড়াশোনা নিয়ে জিজ্ঞাসা", event.currentTarget); }}>
      <div className="form-grid">
        <label>আপনার নাম<input name="name" required autoComplete="name" /></label>
        <label>ফোন নম্বর<input name="phone" type="tel" required autoComplete="tel" /></label>
        <label>কোন দেশ<input name="country" placeholder="ঠিক না হলে খালি রাখুন" /></label>
        <label>কোন বিষয়<input name="subject" /></label>
        {detailed && <><label>শেষ পরীক্ষা ও ফলাফল<input name="result" placeholder="যেমন HSC, BBA" /></label><label>IELTS বা অন্য স্কোর<input name="score" /></label><label>কবে যেতে চান<input name="intake" /></label><label>আনুমানিক বাজেট<input name="budget" /></label></>}
        <label className="form-span-2">কী জানতে চান<textarea name="message" rows={4} /></label>
      </div>
      <button className="button button-whatsapp submit-button">হোয়াটসঅ্যাপে পাঠান</button>
      <p className="form-privacy">আপনার হোয়াটসঅ্যাপে বার্তাটি তৈরি হয়ে খুলবে। সেখানে পাঠান চাপুন। এই ফর্ম ওয়েবসাইটে কিছু জমা রাখে না।</p>
    </form>
  );
}
