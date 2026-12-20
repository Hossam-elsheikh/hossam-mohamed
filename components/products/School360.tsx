"use client";

import Image from "next/image";
import { useState } from "react";
import { productById } from "@/lib/content";
import ProductSection from "./ProductSection";
import s from "./School360.module.css";

const modules = [
  ["admissions", "Admissions", "Applications and enrollment, from the first inquiry to a confirmed seat."],
  ["students", "Students", "A complete record for each student: profile, classes, guardians and admission history."],
  ["academic", "Academic affairs", "Curriculum, lesson plans and teaching resources, organized by subject and grade."],
  ["exams", "Exams and grading", "Schedules, results entry and pass-rate analytics, published the moment they’re ready."],
  ["attendance", "Attendance", "Daily attendance for students and staff, visible straight away."],
  ["calendar", "Calendar", "School events, parent meetings and staff schedules, open to everyone who needs them."],
  ["communication", "Announcements", "Updates sent straight to Telegram and the mobile app, where parents and staff look."],
  ["discussion", "Chat and video calls", "Channels and video calls for staff groups and parent-teacher meetings."],
  ["library", "Library", "Catalog, lending and returns, with availability tracked automatically."],
  ["transport", "Transport", "Bus routes, daily assignments and ride tracking, organized by line."],
  ["hostel", "Hostel", "Rooms and occupancy for resident students, tracked in real time."],
  ["fees", "Fees", "Tuition, invoicing and payment tracking in one place."],
  ["hr", "HR", "Staff records, payroll and HR workflows for teachers and administration."],
  ["canteen", "Canteen", "Meal plans and canteen orders, connected to student accounts."],
  ["school-setup", "School setup", "Grades, classes and sections, arranged the way the school really is."],
] as const;

export default function School360() {
  const [active, setActive] = useState(0);
  const [file, title, text] = modules[active];

  return (
    <ProductSection
      product={productById("school360")}
      lead="School management from admissions to the canteen. Parents and students get a portal and a mobile app, staff get the rest, and every screen, report and notification works in Arabic."
      colors={{ bg: "#0b52d0", fg: "#ffffff", accent: "#ffffff", onAccent: "#0a1f4f" }}
    >
      <div className={`wrap ${s.stage}`}>
        <div className={s.readout} aria-live="polite">
          <Image
            key={file}
            src={`/products/school360/modules/${file}.svg`}
            alt=""
            width={140}
            height={140}
            unoptimized
          />
          <h4>{title}</h4>
          <p>{text}</p>
        </div>
        <ul className={s.modules} aria-label="The fifteen modules">
          {modules.map(([icon, name], i) => (
            <li key={icon}>
              <button
                type="button"
                aria-pressed={i === active}
                onClick={() => setActive(i)}
                onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
              >
                <Image src={`/products/school360/modules/${icon}.svg`} alt="" width={140} height={140} unoptimized />
                <span>{name}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </ProductSection>
  );
}
