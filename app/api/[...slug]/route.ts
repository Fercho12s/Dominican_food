const EXTERNAL_API = "https://aureon-restaurant-api.vercel.app";

function getPathFromSlug(slug: string[]): string {
  return `/${slug.join("/")}`;
}

// Convert UUID string to integer for backend compatibility
function uuidToInt(uuid: string): number {
  let hash = 0;
  for (let i = 0; i < uuid.length; i++) {
    const char = uuid.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return Math.abs(hash) % 2147483647;
}

export async function GET(
  req: Request,
  { params }: { params: Promise<{ slug: string[] }> }
) {
  try {
    const resolvedParams = await params;
    const url = new URL(req.url);
    const path = getPathFromSlug(resolvedParams.slug);
    const query = url.search;
    const fullUrl = `${EXTERNAL_API}${path}${query}`;

    const authHeader = req.headers.get("authorization");
    console.log("[PROXY GET]", {
      slug: resolvedParams.slug,
      path,
      fullUrl,
      hasAuth: !!authHeader,
    });
    const res = await fetch(fullUrl, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        ...(authHeader ? { authorization: authHeader } : {}),
      },
    });

    if (!res.ok) {
      const error = await res.text().catch(() => `HTTP ${res.status}`);
      console.log("[PROXY GET ERROR]", { status: res.status, error, path });
      return new Response(
        JSON.stringify({ error, status: res.status }),
        { status: res.status, headers: { "Content-Type": "application/json" } }
      );
    }

    const data = await res.json();
    console.log("[PROXY GET SUCCESS]", { status: res.status, path });
    return new Response(JSON.stringify(data), {
      status: res.status,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    const errMsg = err instanceof Error ? err.message : "Unknown error";
    console.error("[PROXY GET EXCEPTION]", { error: errMsg });
    return new Response(
      JSON.stringify({ error: errMsg }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}

export async function POST(
  req: Request,
  { params }: { params: Promise<{ slug: string[] }> }
) {
  let path = "";
  try {
    const resolvedParams = await params;
    const url = new URL(req.url);
    path = getPathFromSlug(resolvedParams.slug);
    const fullUrl = `${EXTERNAL_API}${path}`;
    let body = await req.json();
    const authHeader = req.headers.get("authorization");

    // Note: /orders endpoint requires user_id in body (UUID string format)

    console.log("[PROXY POST]", {
      slug: resolvedParams.slug,
      path,
      fullUrl,
      bodyKeys: Object.keys(body),
      hasAuth: !!authHeader,
      body,
    });
    const res = await fetch(fullUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(authHeader ? { authorization: authHeader } : {}),
      },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      const error = await res.text().catch(() => `HTTP ${res.status}`);
      console.log("[PROXY POST ERROR]", { status: res.status, error, path });
      return new Response(
        JSON.stringify({ error, status: res.status }),
        { status: res.status, headers: { "Content-Type": "application/json" } }
      );
    }

    const data = await res.json();
    console.log("[PROXY POST SUCCESS]", { status: res.status, path });
    return new Response(JSON.stringify(data), {
      status: res.status,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    const errMsg = err instanceof Error ? err.message : "Unknown error";
    console.log("[PROXY POST EXCEPTION]", { error: errMsg, path });
    return new Response(
      JSON.stringify({ error: errMsg }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ slug: string[] }> }
) {
  try {
    const resolvedParams = await params;
    const path = getPathFromSlug(resolvedParams.slug);
    const body = await req.json();
    console.log("[PROXY PUT]", { slug: resolvedParams.slug, path });
    const res = await fetch(`${EXTERNAL_API}${path}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        ...(req.headers.get("authorization")
          ? { authorization: req.headers.get("authorization")! }
          : {}),
      },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      const error = await res.text().catch(() => `HTTP ${res.status}`);
      return new Response(
        JSON.stringify({ error, status: res.status }),
        { status: res.status, headers: { "Content-Type": "application/json" } }
      );
    }

    const data = await res.json();
    return new Response(JSON.stringify(data), {
      status: res.status,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err instanceof Error ? err.message : "Unknown error" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ slug: string[] }> }
) {
  try {
    const resolvedParams = await params;
    const path = getPathFromSlug(resolvedParams.slug);
    const body = await req.json();
    console.log("[PROXY PATCH]", { slug: resolvedParams.slug, path });
    const res = await fetch(`${EXTERNAL_API}${path}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        ...(req.headers.get("authorization")
          ? { authorization: req.headers.get("authorization")! }
          : {}),
      },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      const error = await res.text().catch(() => `HTTP ${res.status}`);
      return new Response(
        JSON.stringify({ error, status: res.status }),
        { status: res.status, headers: { "Content-Type": "application/json" } }
      );
    }

    const data = await res.json();
    return new Response(JSON.stringify(data), {
      status: res.status,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err instanceof Error ? err.message : "Unknown error" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ slug: string[] }> }
) {
  try {
    const resolvedParams = await params;
    const path = getPathFromSlug(resolvedParams.slug);
    console.log("[PROXY DELETE]", { slug: resolvedParams.slug, path });
    const res = await fetch(`${EXTERNAL_API}${path}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        ...(req.headers.get("authorization")
          ? { authorization: req.headers.get("authorization")! }
          : {}),
      },
    });

    if (!res.ok) {
      const error = await res.text().catch(() => `HTTP ${res.status}`);
      return new Response(
        JSON.stringify({ error, status: res.status }),
        { status: res.status, headers: { "Content-Type": "application/json" } }
      );
    }

    const data = await res.json().catch(() => ({}));
    return new Response(JSON.stringify(data), {
      status: res.status,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err instanceof Error ? err.message : "Unknown error" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
