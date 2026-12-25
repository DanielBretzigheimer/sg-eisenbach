import { createClient } from "npm:@supabase/supabase-js@2"

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
}

Deno.serve(async (request) => {
  if (request.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders })
  }

  if (request.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    })
  }

  const supabaseUrl = Deno.env.get("SUPABASE_URL")
  const supabaseAnonKey = Deno.env.get("SUPABASE_ANON_KEY")
  const supabaseServiceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")

  if (!supabaseUrl || !supabaseAnonKey || !supabaseServiceRoleKey) {
    return new Response(
      JSON.stringify({ error: "Supabase environment is incomplete" }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      },
    )
  }

  const authorization = request.headers.get("Authorization")
  if (!authorization) {
    return new Response(JSON.stringify({ error: "Missing authorization" }), {
      status: 401,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    })
  }

  const callerClient = createClient(supabaseUrl, supabaseAnonKey, {
    global: { headers: { Authorization: authorization } },
  })
  const { data: callerData, error: callerError } =
    await callerClient.auth.getUser()

  if (callerError || !callerData.user) {
    return new Response(JSON.stringify({ error: "Not authenticated" }), {
      status: 401,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    })
  }

  const { data: callerProfile, error: profileError } = await callerClient
    .from("app_users")
    .select("role")
    .eq("id", callerData.user.id)
    .single()

  if (profileError || callerProfile?.role !== "admin") {
    return new Response(JSON.stringify({ error: "Admin access required" }), {
      status: 403,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    })
  }

  let body: {
    operation?: "create" | "update" | "delete"
    userId?: string
    firstname?: string
    lastname?: string
    birthday?: string | null
    mail?: string
    role?: "member" | "reporter" | "admin"
  }

  try {
    body = await request.json()
  } catch {
    return new Response(JSON.stringify({ error: "Invalid JSON" }), {
      status: 400,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    })
  }

  const firstname = body.firstname?.trim()
  const lastname = body.lastname?.trim()
  const mail = body.mail?.trim().toLowerCase()
  const role = body.role
  const operation = body.operation ?? "create"
  const userId = body.userId
  const birthday =
    body.birthday && /^\d{4}-\d{2}-\d{2}$/.test(body.birthday)
      ? body.birthday
      : null

  const adminClient = createClient(supabaseUrl, supabaseServiceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  })

  if (operation === "delete") {
    if (!userId) {
      return new Response(JSON.stringify({ error: "Benutzer-ID fehlt." }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      })
    }

    const { error: deleteError } =
      await adminClient.auth.admin.deleteUser(userId)

    if (deleteError) {
      return new Response(JSON.stringify({ error: deleteError.message }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      })
    }

    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    })
  }

  if (!firstname || !lastname || !mail) {
    return new Response(
      JSON.stringify({
        error: "Vorname, Nachname und E-Mail sind erforderlich.",
      }),
      {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      },
    )
  }

  if (!role || !["member", "reporter", "admin"].includes(role)) {
    return new Response(JSON.stringify({ error: "Ungültige Rolle." }), {
      status: 400,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    })
  }

  if (operation === "update") {
    if (!userId) {
      return new Response(JSON.stringify({ error: "Benutzer-ID fehlt." }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      })
    }

    const { error: authUpdateError } =
      await adminClient.auth.admin.updateUserById(userId, {
        email: mail,
        email_confirm: true,
        user_metadata: { firstname, lastname, birthday, mail, role },
      })

    if (authUpdateError) {
      return new Response(JSON.stringify({ error: authUpdateError.message }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      })
    }

    const { error: profileUpdateError } = await adminClient
      .from("app_users")
      .update({
        firstname,
        lastname,
        birthday,
        mail,
        role,
      })
      .eq("id", userId)

    if (profileUpdateError) {
      return new Response(
        JSON.stringify({ error: profileUpdateError.message }),
        {
          status: 500,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        },
      )
    }

    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    })
  }

  const bytes = new Uint8Array(18)
  crypto.getRandomValues(bytes)
  const password =
    Array.from(bytes, (byte) =>
      "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789".charAt(
        byte % 58,
      ),
    ).join("") + "!A2"

  const { data: created, error: createError } =
    await adminClient.auth.admin.createUser({
      email: mail,
      password,
      email_confirm: true,
      user_metadata: { firstname, lastname, birthday, mail, role },
    })

  if (createError || !created.user) {
    return new Response(
      JSON.stringify({
        error: createError?.message ?? "Benutzer konnte nicht erstellt werden.",
      }),
      {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      },
    )
  }

  const { error: updateError } = await adminClient
    .from("app_users")
    .update({
      firstname,
      lastname,
      birthday,
      mail,
      role,
    })
    .eq("id", created.user.id)

  if (updateError) {
    await adminClient.auth.admin.deleteUser(created.user.id)
    return new Response(JSON.stringify({ error: updateError.message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    })
  }

  return new Response(
    JSON.stringify({ email: mail, temporaryPassword: password }),
    {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    },
  )
})
