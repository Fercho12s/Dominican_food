const EXTERNAL_API = "https://aureon-restaurant-api.vercel.app";

export async function GET(req: Request) {
  const url = new URL(req.url);
  // En Next.js 13+ App Router, pathname es relativo a la ruta base
  // Para /api/route.ts, pathname de /api/products es /products
  const path = url.pathname.startsWith("/api")
    ? url.pathname.slice(4)  // Remover /api
    : url.pathname;
  const query = url.search;

  try {
    const res = await fetch(`${EXTERNAL_API}${path}${query}`, {
      method: "GET",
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

export async function POST(req: Request) {
  const url = new URL(req.url);
  const path = url.pathname.startsWith("/api")
    ? url.pathname.slice(4)
    : url.pathname;

  try {
    const body = await req.json();
    const res = await fetch(`${EXTERNAL_API}${path}`, {
      method: "POST",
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

export async function PUT(req: Request) {
  const url = new URL(req.url);
  const path = url.pathname.startsWith("/api")
    ? url.pathname.slice(4)
    : url.pathname;

  try {
    const body = await req.json();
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

export async function PATCH(req: Request) {
  const url = new URL(req.url);
  const path = url.pathname.startsWith("/api")
    ? url.pathname.slice(4)
    : url.pathname;

  try {
    const body = await req.json();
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

export async function DELETE(req: Request) {
  const url = new URL(req.url);
  const path = url.pathname.startsWith("/api")
    ? url.pathname.slice(4)
    : url.pathname;

  try {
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
