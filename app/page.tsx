'use client'
import {supabase} from "@/lib/superbase";
import Image from "next/image";

// const setNewUser = async () => {
//   const { data, error } = await supabase.from("client").insert({
//     email: "nanso@gmail.com",
//     number: "08035365080",
//   });


//   if(data) console.log('Data',data)
//   if(error) console.log('Error',error)
// };



export default function Home() {
  return <>
  <div>Login in</div>
  </>;
}
