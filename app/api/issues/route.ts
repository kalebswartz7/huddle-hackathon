import { NextRequest, NextResponse } from "next/server";

// Hardcoded bearer token for authentication
const BEARER_TOKEN = "huddle-hackathon-2025-secret-token";

// Define the Issue type
export interface Issue {
  id: string;
  title: string;
  description: string;
  category:
    | "concierge"
    | "sms"
    | "voice"
    | "helpdesk"
    | "livechat"
    | "crm"
    | "knowledge-base"
    | "articles"
    | "answer-engine"
    | "dev-platform"
    | "capacitydb"
    | "automations"
    | "workflows"
    | "intelligent-document-processing"
    | "analytics";
  severity: "low" | "medium" | "high" | "critical";
  status: "open" | "in-progress" | "resolved";
  createdAt: string;
  updatedAt: string;
  resolutionReason?: string;
  resolutionDetails?: string;
}

// In-memory data store (exported so it can be accessed by child routes)
export let issues: Issue[] = [];

// Helper function to validate bearer token
function validateToken(request: NextRequest): boolean {
  const authHeader = request.headers.get("authorization");
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return false;
  }
  const token = authHeader.substring(7); // Remove 'Bearer ' prefix
  return token === BEARER_TOKEN;
}

// GET - Retrieve all issues
export async function GET(request: NextRequest) {
  // Validate bearer token
  if (!validateToken(request)) {
    return NextResponse.json(
      {
        success: false,
        error: "Unauthorized - Invalid or missing bearer token",
      },
      { status: 401 }
    );
  }

  return NextResponse.json({
    success: true,
    data: issues,
    count: issues.length,
  });
}

// POST - Create a new issue
export async function POST(request: NextRequest) {
  // Validate bearer token
  if (!validateToken(request)) {
    return NextResponse.json(
      {
        success: false,
        error: "Unauthorized - Invalid or missing bearer token",
      },
      { status: 401 }
    );
  }

  try {
    const body = await request.json();

    // Validate required fields
    if (!body.title || !body.description) {
      return NextResponse.json(
        {
          success: false,
          error: "Title and description are required",
        },
        { status: 400 }
      );
    }

    // Create new issue
    const newIssue: Issue = {
      id: Date.now().toString(),
      title: body.title,
      description: body.description,
      category: body.category || "concierge",
      severity: body.severity || "medium",
      status: body.status || "open",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    // Add to in-memory store
    issues.push(newIssue);

    return NextResponse.json(
      {
        success: true,
        data: newIssue,
        message: "Issue created successfully",
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: "Invalid request body",
      },
      { status: 400 }
    );
  }
}

// DELETE - Clear all issues (useful for testing)
export async function DELETE(request: NextRequest) {
  // Validate bearer token
  if (!validateToken(request)) {
    return NextResponse.json(
      {
        success: false,
        error: "Unauthorized - Invalid or missing bearer token",
      },
      { status: 401 }
    );
  }

  issues = [];
  return NextResponse.json({
    success: true,
    message: "All issues cleared",
  });
}
