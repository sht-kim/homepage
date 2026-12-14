import { Company } from "@/components/Company";
import { Contact } from "@/components/Contact";
import { CustomDev } from "@/components/CustomDev";
import { Education } from "@/components/Education";
import { Hero } from "@/components/Hero";
import { Problems } from "@/components/Problems";
import { Products } from "@/components/Products";
import { Proof } from "@/components/Proof";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Problems />
      <Products />
      <Education />
      <CustomDev />
      <Proof />
      <Company />
      <Contact />
    </>
  );
}
