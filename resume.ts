const usResume = "/resumes/Resume_Sycz_DotNet.pdf";
const japanResume = "/resumes/Resume_Sycz_DotNet_Japan.pdf";

async function selectResume(): Promise<string> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 3000);
  try {
    const response = await fetch("https://api.country.is/", {
      signal: controller.signal,
      credentials: "omit",
      referrerPolicy: "no-referrer",
      cache: "no-store",
    });
    if (!response.ok) throw new Error("Country lookup failed");
    const { country } = await response.json();
    if (typeof country !== "string" || !/^[A-Z]{2}$/.test(country)) {
      throw new Error("Missing country code");
    }
    return country === "JP" ? japanResume : usResume;
  } finally {
    clearTimeout(timeout);
  }
}

let resumeForVisit: Promise<string> | undefined;

export function getResumeUrl(): Promise<string> {
  resumeForVisit ??= selectResume().catch(() => {
    // Use the fallback for this open, then retry the next time the resume is opened.
    resumeForVisit = undefined;
    return usResume;
  });
  return resumeForVisit;
}
