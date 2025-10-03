"use client";
import AuthSection from "@/components/AuthSection";
import TaxManager from "@/components/TaskSection";
import { Button } from "@/components/ui/button";
import supabase from "@/lib/superbase";
import { useEffect, useState } from "react";

export default function TaxPage() {
  const [session, setSession] = useState<any>(null);

  const signOutUser = async () => {
    await supabase.auth.signOut();
  };

  useEffect(() => {
    const fecthUser = async () => {
      const currentUser = await supabase.auth.getSession();
      setSession(currentUser.data.session);
      console.log("Session", currentUser);
    };
    const { data: authListener } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setSession(session);
      }
    );

    fecthUser();

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);
  return (
    <div>
      {session ? (
        <>
          <Button onClick={signOutUser}>Logout</Button>
          <TaxManager />{" "}
        </>
      ) : (
        <AuthSection />
      )}
    </div>
  );
}
