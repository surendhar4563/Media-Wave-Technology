import type { AdminInquiry } from "@/types/admin";

// Sample UI data for Contact Inquiries
export const INITIAL_INQUIRIES: AdminInquiry[] = [
  {
    id: "inq-1",
    sender: "Marcus Vance",
    company: "Northstar Logistics",
    email: "m.vance@northstar.example",
    topic: "Cloud migration scope",
    subject: "Cloud migration scope & timeline",
    message:
      "Looking to migrate 14 legacy services to managed Kubernetes in Q1 and would like an architecture scoping session.",
    received: "Dec 4, 2026",
    status: "New",
  },
  {
    id: "inq-2",
    sender: "Priya Nair",
    company: "Helios Health",
    email: "priya.nair@helios.example",
    topic: "Portal redesign RFP",
    subject: "Patient portal redesign RFP",
    message:
      "Requesting a UX/UI redesign and WCAG AA accessibility audit for our patient portal ahead of Q2 release.",
    received: "Dec 3, 2026",
    status: "In Progress",
  },
  {
    id: "inq-3",
    sender: "Hannah Lindqvist",
    company: "Kiteworks Retail",
    email: "hannah@kiteworks.example",
    topic: "Mobile app retainer",
    subject: "Mobile app retainer",
    message:
      "Interested in ongoing iOS and Android maintenance and feature delivery for our retail loyalty app.",
    received: "Dec 2, 2026",
    status: "Replied",
  },
  {
    id: "inq-4",
    sender: "David Okafor",
    company: "Crestline Financial",
    email: "d.okafor@crestline.example",
    topic: "Security audit inquiry",
    subject: "Security & IT consulting",
    message:
      "Need an application architecture and security hardening review before our SOC 2 Type II renewal.",
    received: "Dec 1, 2026",
    status: "New",
  },
];
