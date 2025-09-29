import { google } from "googleapis"
import { NextResponse } from "next/server"

const auth = new google.auth.GoogleAuth({
  keyFile: "tech-nora-ec2421c290df.json", // ⚠️ is file ko root me rakho (backend-only, gitignore karo)
  scopes: ["https://www.googleapis.com/auth/spreadsheets"],
})

const sheets = google.sheets("v4")

// Sheet IDs
const GENERAL_FORMS_SHEET_ID = "1uaq3hlbtN2ZQtYFxwJ5k_TOX3dHEjIxc9TFyKd9vzJM"
const INQUIRIES_SHEET_ID = "1TFSHYE4ZraUj6pBRFXTjuZHvAO4HVqGb6nURGUAwsSA"
const CHECKOUT_SHEET_ID = "1wmc50jw4aVGpWWbUqX2NkozjoR6vyUtYSMZBIbFFyxg"

export async function POST(req: Request) {
  try {
    const { type, data } = await req.json()

    let spreadsheetId = ""
    let values: any[][] = []

    switch (type) {
      case "general":
        spreadsheetId = GENERAL_FORMS_SHEET_ID
        values = [[
          data.name, data.email, data.phone || "", data.address || "",
          data.date || "", data.message || "", data.course || "",
          data.ageGroup || "", data.schedule || "", data.experience || "",
          data.submissionType, data.timestamp
        ]]
        break
      case "inquiry":
        spreadsheetId = INQUIRIES_SHEET_ID
        values = [[
          data.name, data.email, data.phone || "", data.organization || "",
          data.message || "", data.inquiryType, data.timestamp
        ]]
        break
      case "checkout":
        spreadsheetId = CHECKOUT_SHEET_ID
        const items = data.items.map((it: any) =>
          `${it.name} (x${it.quantity}) = ${it.price}`
        ).join(", ")
        values = [[
          data.name, data.email, data.phone || "", data.address,
          items, data.total, data.timestamp
        ]]
        break
      default:
        return NextResponse.json({ success: false, message: "Invalid type" }, { status: 400 })
    }

    // ...existing code...
    const client = await auth.getClient()
    const sheets = google.sheets({ version: "v4", auth: client })
    await sheets.spreadsheets.values.append({
      spreadsheetId,
      range: "Sheet1!A:Z",
      valueInputOption: "RAW",
      requestBody: { values },
    })
    // ...existing code...

    return NextResponse.json({ success: true, message: "Saved to Google Sheets!" })
  } catch (err) {
    console.error("Google Sheets error:", err)
    return NextResponse.json({ success: false, message: "Failed to save" }, { status: 500 })
  }
}
