import {
  createContext,
  useContext,
  useEffect,
  useState,
  type PropsWithChildren,
} from "react"
import type { Session } from "@supabase/supabase-js"
import { supabase } from "./supabase"
import type { Enums, Tables } from "./database.types"

export type AppUserRole = Enums<"app_user_role">
export type AppUserProfile = Tables<"app_users">

type AuthContextValue = {
  session: Session | null
  profile: AppUserProfile | null
  loading: boolean
  signIn: (email: string, password: string) => Promise<AppUserProfile | null>
  signOut: () => Promise<void>
  refreshProfile: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: PropsWithChildren) {
  const [session, setSession] = useState<Session | null>(null)
  const [profile, setProfile] = useState<AppUserProfile | null>(null)
  const [loading, setLoading] = useState(true)

  async function loadProfile(userId: string): Promise<AppUserProfile | null> {
    if (!supabase) {
      setProfile(null)
      return null
    }

    const { data, error } = await supabase
      .from("app_users")
      .select("*")
      .eq("id", userId)
      .maybeSingle()

    if (error) throw error
    const nextProfile = data
    setProfile(nextProfile)
    return nextProfile
  }

  useEffect(() => {
    if (!supabase) {
      setLoading(false)
      return
    }

    void supabase.auth.getSession().then(async ({ data }) => {
      const nextSession = data.session
      setSession(nextSession)
      if (nextSession) {
        await loadProfile(nextSession.user.id)
      }
      setLoading(false)
    })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (_event, nextSession) => {
      setSession(nextSession)
      if (nextSession) {
        await loadProfile(nextSession.user.id)
      } else {
        setProfile(null)
      }
      setLoading(false)
    })

    return () => subscription.unsubscribe()
  }, [])

  async function signIn(email: string, password: string) {
    if (!supabase) throw new Error("Supabase ist nicht konfiguriert.")
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })
    if (error) throw error
    if (!data.user) return null
    return loadProfile(data.user.id)
  }

  async function signOut() {
    if (!supabase) return
    const { error } = await supabase.auth.signOut()
    if (error) throw error
  }

  async function refreshProfile() {
    if (session) await loadProfile(session.user.id)
  }

  return (
    <AuthContext.Provider
      value={{ session, profile, loading, signIn, signOut, refreshProfile }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error("useAuth must be used within AuthProvider")
  return context
}
