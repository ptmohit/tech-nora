export async function submitToGoogleSheets(
  data: any,
  type: "general" | "inquiry" | "checkout"
) {
  try {
    const res = await fetch("/api/google-sheets", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type, data }),
    })

    return await res.json()
  } catch (error) {
    console.error("Form submission error:", error)
    return { success: false, message: "Failed to submit form" }
  }
}
