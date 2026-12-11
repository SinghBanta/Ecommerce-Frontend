
import React from "react";
import {
  ShoppingBag,
  Heart,
  ShieldCheck,
  Truck,
  Headphones,
  Target,
  Eye,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Users,
  PackageCheck,
  Star,
} from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../components/Layout/Navbar";
import Footer from "../components/Layout/Footer";

const About = () => {
  const features = [
    {
      icon: ShieldCheck,
      title: "Quality Products",
      description:
        "We focus on bringing you carefully selected products that meet quality standards.",
    },
    {
      icon: Truck,
      title: "Reliable Delivery",
      description:
        "Enjoy a smooth shopping experience with convenient and reliable delivery.",
    },
    {
      icon: Headphones,
      title: "Customer Support",
      description:
        "Our goal is to make every shopping experience simple, helpful and hassle-free.",
    },
    {
      icon: Heart,
      title: "Customer First",
      description:
        "Your satisfaction matters to us. We put your needs at the heart of everything we do.",
    },
  ];

  const values = [
    {
      icon: Target,
      title: "Our Mission",
      description:
        "To make online shopping easier and more enjoyable by bringing quality products, great value and convenience together in one place.",
    },
    {
      icon: Eye,
      title: "Our Vision",
      description:
        "To become a trusted shopping destination where customers discover products they love and enjoy a seamless shopping experience.",
    },
  ];

  return (
    <>
    <Navbar/>
    <div className="w-full overflow-hidden bg-white text-gray-900">

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#fff8f2] via-white to-[#fff0e5] py-20 sm:py-24 lg:py-28 px-4 lg:px-8">
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-orange-200/30 blur-3xl"></div>
        <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-orange-100/50 blur-3xl"></div>

        <div className="relative mx-auto grid max-w-[1200px] items-center gap-12 lg:grid-cols-2 ">

          {/* Left Content */}
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#F56900] shadow-sm">
              <Sparkles size={15} />
              Get to Know Us
            </div>

            <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Shopping Made
              <span className="block text-[#F56900]">
                Smarter & Better.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-gray-600 sm:text-lg">
              Welcome to ShopConsole, your one-stop destination for quality
              products, amazing deals and a seamless shopping experience.
              We believe shopping should be simple, enjoyable and accessible
              to everyone.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 rounded-full bg-[#F56900] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-orange-200 transition duration-300 hover:-translate-y-1 hover:bg-[#C2500A]"
              >
                Explore Products
                <ArrowRight size={18} />
              </Link>

              <a
                href="#our-story"
                className="rounded-full border border-gray-300 bg-white px-7 py-3.5 text-sm font-semibold text-gray-800 transition hover:border-[#F56900] hover:text-[#F56900]"
              >
                Our Story
              </a>
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative mx-auto flex h-[350px] w-full max-w-[500px] items-center justify-center sm:h-[430px]">

            <div className="absolute h-[290px] w-[290px] rounded-full bg-gradient-to-br from-orange-200 to-[#F56900]/30 sm:h-[360px] sm:w-[360px]"></div>

            <div className="absolute right-5 top-5 h-20 w-20 rounded-full bg-orange-300/30 blur-xl"></div>

            <div className="relative z-10 grid grid-cols-2 gap-8">

              <div className="flex h-36 w-36 flex-col items-center justify-center rounded-3xl border border-white bg-white/90 shadow-xl transition duration-300 hover:-translate-y-2 sm:h-44 sm:w-44">
                <ShoppingBag size={45} className="text-[#F56900]" />
                <span className="mt-4 font-bold text-gray-800">Shopping</span>
              </div>

              <div className="mt-10 flex h-36 w-36 flex-col items-center justify-center rounded-3xl border border-white bg-white/90 shadow-xl transition duration-300 hover:-translate-y-2 sm:h-44 sm:w-44">
                <Heart size={45} className="text-[#F56900]" />
                <span className="mt-4 font-bold text-gray-800">Customer Love</span>
              </div>

              <div className="-mt-6 flex h-36 w-36 flex-col items-center justify-center rounded-3xl border border-white bg-white/90 shadow-xl transition duration-300 hover:-translate-y-2 sm:h-44 sm:w-44">
                <PackageCheck size={45} className="text-[#F56900]" />
                <span className="mt-4 font-bold text-gray-800">Quality</span>
              </div>

              <div className="flex h-36 w-36 flex-col items-center justify-center rounded-3xl border border-white bg-white/90 shadow-xl transition duration-300 hover:-translate-y-2 sm:h-44 sm:w-44">
                <Star size={45} className="text-[#F56900]" />
                <span className="mt-4 font-bold text-gray-800">Great Value</span>
              </div>

            </div>

            {/* <div className="absolute -bottom-2 left-0 rounded-2xl bg-white px-5 py-3 shadow-xl sm:left-2">
              <p className="text-sm font-bold text-gray-900">
                Smarter Shopping.
              </p>
              <p className="text-xs font-semibold text-[#F56900]">
                Better Living.
              </p>
            </div> */}

          </div>
        </div>
      </section>

      {/* Our Story */}
      <section id="our-story" className="py-20 sm:py-24 px-4 lg:px-8">
        <div className="mx-auto grid max-w-[1200px] items-center gap-14 lg:grid-cols-2">

          <div className="relative">
            <div className="rounded-[30px] bg-gradient-to-br from-orange-100 via-[#fff5ec] to-orange-200 p-8 sm:p-12">
              <div className="grid grid-cols-2 gap-4">

                <div className="flex min-h-44 flex-col items-center justify-center rounded-3xl bg-white p-5 shadow-sm">
                  <ShoppingBag size={48} className="text-[#F56900]" />
                  <h3 className="mt-4 text-center text-[14px] font-bold lg:font-bold">Easy Shopping</h3>
                </div>

                <div className="mt-8 flex min-h-44 flex-col items-center justify-center rounded-3xl bg-white p-5 shadow-sm">
                  <ShieldCheck size={48} className="text-[#F56900]" />
                  <h3 className="mt-4 text-center text-[14px] font-bold lg:font-bold">Trusted Quality</h3>
                </div>

                <div className="flex min-h-44 flex-col items-center justify-center rounded-3xl bg-white p-5 shadow-sm">
                  <Heart size={48} className="text-[#F56900]" />
                  <h3 className="mt-4 text-center text-[14px] font-bold lg:font-bold">Customer Focus</h3>
                </div>

                <div className="flex min-h-44 flex-col items-center justify-center rounded-3xl bg-white p-5 shadow-sm">
                  <Sparkles size={48} className="text-[#F56900]" />
                  <h3 className="mt-4 text-center text-[14px] font-bold lg:font-bold">Amazing Finds</h3>
                </div>

              </div>
            </div>

            <div className="absolute -right-3 -top-5 rounded-2xl bg-[#F56900] px-5 py-3 text-white shadow-lg sm:-right-3">
              <p className="text-lg font-extrabold">ShopConsole</p>
              <p className="text-xs">Smarter Shopping</p>
            </div>
          </div>

          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-[3px] text-[#F56900]">
              Who We Are
            </p>

            <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
              A Better Way to
              <span className="text-[#F56900]"> Shop Online</span>
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              At ShopConsole, we believe that finding the right products
              should never be complicated. That's why we are building a
              shopping destination that brings together convenience,
              quality and value.
            </p>

            <p className="mt-4 leading-8 text-gray-600">
              From everyday essentials to exciting new discoveries, our
              goal is to help customers explore products that make their
              everyday lives better.
            </p>

            <div className="mt-7 space-y-4">
              {[
                "A convenient and enjoyable shopping experience",
                "Carefully selected product collections",
                "Focus on quality and customer satisfaction",
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2
                    size={21}
                    className="mt-1 shrink-0 text-[#F56900]"
                  />
                  <p className="text-sm font-medium text-gray-700 sm:text-base">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-[#fff8f2] py-20 sm:py-24 px-4 lg:px-8 ">
        <div className="mx-auto max-w-[1200px]">

          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-[3px] text-[#F56900]">
              What Drives Us
            </p>
            <h2 className="text-3xl font-extrabold sm:text-4xl">
              Our Mission & <span className="text-[#F56900]">Vision</span>
            </h2>
            {/* <p className="mt-4 leading-7 text-gray-600">
              Everything we do is guided by our commitment to making
              shopping better for everyone.
            </p> */}
          </div>

          <div className="grid gap-7 md:grid-cols-2">
            {values.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="group rounded-3xl border border-orange-100 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl sm:p-10"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-50 transition group-hover:bg-[#F56900]">
                    <Icon
                      size={32}
                      className="text-[#F56900] transition group-hover:text-white"
                    />
                  </div>

                  <h3 className="mt-7 text-2xl font-bold">
                    {item.title}
                  </h3>

                  <p className="mt-4 leading-8 text-gray-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 sm:py-24 px-4 lg:px-8">
        <div className="mx-auto max-w-[1200px]">

          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-[3px] text-[#F56900]">
              The ShopConsole Difference
            </p>

            <h2 className="text-3xl font-extrabold sm:text-4xl">
              Why Shop With <span className="text-[#F56900]">Us?</span>
            </h2>

            {/* <p className="mt-4 leading-7 text-gray-600">
              We aim to make every step of your shopping journey
              convenient, reliable and enjoyable.
            </p> */}
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <div
                  key={index}
                  className="group rounded-3xl border border-gray-100 bg-white p-7 text-center shadow-sm transition duration-300 hover:-translate-y-2 hover:border-orange-200 hover:shadow-xl"
                >
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-50 transition duration-300 group-hover:bg-[#F56900]">
                    <Icon
                      size={30}
                      className="text-[#F56900] transition group-hover:text-white"
                    />
                  </div>

                  <h3 className="mt-6 text-lg font-bold">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-500">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Final CTA */}
      <section className="lg:px-8 px-4 pb-20 sm:pb-24">
        <div className="relative mx-auto max-w-[1200px] overflow-hidden rounded-[30px] bg-gradient-to-r from-[#f56900] to-[#ff8a32] px-7 py-16 text-center text-white sm:px-12 sm:py-20">

          <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border-[35px] border-white/10"></div>
          <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full border-[35px] border-white/10"></div>

          <div className="relative z-10">
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20">
              <ShoppingBag size={30} />
            </div>

            <h2 className="text-3xl font-extrabold sm:text-4xl lg:text-5xl">
              Ready to Shop Smarter?
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-7 text-white/90">
              Discover quality products, explore exciting collections
              and enjoy a better way to shop with ShopConsole.
            </p>

            <Link
              to="/shop"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-bold text-[#F56900] shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-gray-100"
            >
              Start Shopping
              <ArrowRight size={18} />
            </Link>
          </div>

        </div>
      </section>

    </div>
    <Footer/>
    </>
  );
};

export default About;
