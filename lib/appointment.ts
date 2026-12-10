export type AppointmentValues = {
  name: string;
  phone: string;
  service: string;
  date: string;
  time: string;
};

export type AppointmentErrors = Partial<Record<keyof AppointmentValues, string>>;

export function todayISODate(now: Date = new Date()): string {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function validateAppointment(
  values: AppointmentValues,
  today: string = todayISODate(),
): AppointmentErrors {
  const errors: AppointmentErrors = {};
  const name = values.name.trim();
  const phone = values.phone.trim();
  const phoneDigits = phone.replace(/\D/g, "").length;

  if (name.length < 2) {
    errors.name = "Enter your full name (at least 2 characters).";
  }
  if (!/^\+?[\d\s()-]+$/.test(phone) || phoneDigits < 10 || phoneDigits > 13) {
    errors.phone = "Enter a valid phone number with 10 to 13 digits.";
  }
  if (!values.service) {
    errors.service = "Choose a service.";
  }
  if (!values.date) {
    errors.date = "Choose a date.";
  } else if (values.date < today) {
    errors.date = "Choose today or a later date.";
  }
  if (!values.time) {
    errors.time = "Choose a time.";
  }

  return errors;
}

export function buildAppointmentWhatsAppUrl(
  whatsappNumber: string,
  values: AppointmentValues,
): string {
  const message = [
    "Appointment request",
    `Name: ${values.name.trim()}`,
    `Phone: ${values.phone.trim()}`,
    `Service: ${values.service}`,
    `Date: ${values.date}`,
    `Time: ${values.time}`,
  ].join("\n");

  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}
