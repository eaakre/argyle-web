export const domainUrl = "https://ci.argyle.mn.us";

// City Office and City Shop hours. Used by the footer, the contact page and
// the homepage structured data. The City Office page in Sanity has its own copy.
export const officeHours = [
  {
    label: "Monday - Thursday",
    display: "7:00 AM - 4:30 PM",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"],
    opens: "07:00",
    closes: "16:30",
  },
  {
    label: "Friday",
    display: "7:00 AM - 11:00 AM",
    dayOfWeek: ["Friday"],
    opens: "07:00",
    closes: "11:00",
  },
];
