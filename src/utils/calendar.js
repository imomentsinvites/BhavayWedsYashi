export function downloadWeddingCalendar() {
  const title = encodeURIComponent("Wedding of Bhavay & Yashi");
  const details = encodeURIComponent("Wedding celebrations of Bhavay Arora & Yashi Saini.");
  const url = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=20270118T043000Z/20270118T183000Z&details=${details}&location=Orana+Aurnum,+Mayapuri,+New+Delhi`;
  window.open(url, "_blank", "noopener,noreferrer");
}
