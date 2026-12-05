import Cta from '@/components/common/Cta'
import Navbar from '@/components/common/Navbar'
import AboutUsSection from '@/components/home/AboutUsSection'
import HeroSection from '@/components/home/HeroSection'
import IndustriesSection from '@/components/home/IndustriesSection'
import ProductSection from '@/components/home/ProductSection'
import ServiceSection from '@/components/home/ServiceSection'
import WhyChooseUsSection from '@/components/home/WhyChooseUsSection'
import ProductPage from '@/components/pages/ProductPage'
import React from 'react'

const page = () => {
  return (
    <div>
      <HeroSection/>
      <AboutUsSection/>
      <ServiceSection/>
      <ProductSection/>
      <WhyChooseUsSection/>
      <IndustriesSection/>
      <Cta/>
    </div>
  )
}

export default page