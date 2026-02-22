"use client"
import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export default function Hero() {

  const heroRef = useRef(null)
  const headlineRef = useRef(null)
  const statsRef = useRef([])
  const numberRefs = useRef([])
  const imageRef = useRef(null)

  useEffect(() => {

    const ctx = gsap.context(() => {

      gsap.from(headlineRef.current, {
        y: 60,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out"
      })

      gsap.from(statsRef.current, {
        y: 40,
        opacity: 0,
        stagger: 0.3,
        delay: 0.5,
        duration: 1,
        ease: "power2.out"
      })

      statsRef.current.forEach((stat, index) => {

        const target = parseInt(stat.dataset.value)

        gsap.fromTo(
          numberRefs.current[index],
          { innerText: 0 },
          {
            innerText: target,
            duration: 1.5,
            ease: "power1.out",
            snap: { innerText: 1 },
            scrollTrigger: {
              trigger: stat,
              start: "top 85%",
              once: true
            },
            onUpdate: function () {
              numberRefs.current[index].innerText =
                Math.floor(this.targets()[0].innerText) + "%"
            }
          }
        )
      })


      const image = imageRef.current

      gsap.fromTo(
        image,
        { x:-50 }, 
        {
          x:900,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true
          }
        }
      )

      gsap.from(image, {
  opacity: 0,
  x: -100,
  duration: 1.5,
  ease: "power3.out"
})


      gsap.to(headlineRef.current, {
        y: -80,
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true
        }
      })

    }, heroRef)

    return () => ctx.revert()

  }, [])

  return (
    <section
      ref={heroRef}
      className="h-screen relative overflow-hidden flex flex-col items-center justify-center bg-gradient-to-b from-black to-gray-900 text-white"
    >


      <h1
        ref={headlineRef}
        className="text-6xl md:text-7xl font-bold tracking-[0.4em] text-center"
      >
        W E L C O M E <br />
        I T Z F I Z Z
      </h1>


      <div className="flex gap-16 mt-16">
        {[
          { value: 95, label: "Growth" },
          { value: 120, label: "ROI" },
          { value: 85, label: "Success" }
        ].map((item, index) => (
          <div
            key={index}
            ref={el => statsRef.current[index] = el}
            data-value={item.value}
            className="text-center"
          >
            <h2
              ref={el => numberRefs.current[index] = el}
              className="text-4xl font-bold"
            >
              0%
            </h2>
            <p className="text-gray-400 mt-2">{item.label}</p>
          </div>
        ))}
      </div>


      <img
        ref={imageRef}
        src="/sedan.png"
        alt="Car"
        className="h-40 invert absolute bottom-10 left-20 w-[120px] pointer-events-none "
      />
    </section>
  )
}