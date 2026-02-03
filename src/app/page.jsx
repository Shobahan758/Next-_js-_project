import Image from "next/image";

import Login from "./(auth)/login/page";
import Header from "@/components/layouts/header";
import PricingPage from "./(public)/pricing/page";
import SignUp from "./(auth)/signup/page";

export default function Home() {

  return (
    <div>
      
    
     <Login />
      <SignUp />
     <PricingPage />

    </div>
  )
}
