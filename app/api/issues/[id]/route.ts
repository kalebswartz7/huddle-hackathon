import { NextRequest, NextResponse } from "next/server";
import { issues } from "../route";

const BEARER_TOKEN = "huddle-hackathon-2025-secret-token";

function validateToken(request: NextRequest): boolean {
  const authHeader = request.headers.get("authorization");
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return false;
  }
  const token = authHeader.substring(7);
  return token === BEARER_TOKEN;
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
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
    const { id } = await params;
    const body = await request.json();
    
    // Find the issue by ID
    const issueIndex = issues.findIndex((issue) => issue.id === id);

    if (issueIndex === -1) {
      return NextResponse.json(
        {
          success: false,
          error: "Issue not found",
        },
        { status: 404 }
      );
    }

    // Update the issue
    const updatedIssue = {
      ...issues[issueIndex],
      ...body,
      updatedAt: new Date().toISOString(),
    };

    issues[issueIndex] = updatedIssue;

    return NextResponse.json({
      success: true,
      data: updatedIssue,
      message: "Issue updated successfully",
    });
  } catch (error) {
    console.error("Error updating issue:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to update issue",
      },
      { status: 500 }
    );
  }
}

