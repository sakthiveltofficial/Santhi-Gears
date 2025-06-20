"use client";
import { Draco } from "@/Three/Model/Draco";
import {
  BakeShadows,
  CameraControls,
  ContactShadows,
  Environment,
  Float,
  Html,
  Loader,
  Preload,
  Text,
  Billboard,
  VideoTexture,
  useVideoTexture,
} from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import React, { Suspense, useEffect, useRef, useState } from "react";
import { button, useControls } from "leva";
import { DracoScene } from "@/Three/Scence/DracoScene";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import * as THREE from "three";

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

const degreeToRadian = (degree) => {
  return degree * (Math.PI / 180);
};

const Hero = () => {
  const cameraControlsRef = useRef(null);
  const containerRef = useRef(null);
  const textsRef = useRef({});
  const isIntroDone = useRef(false);
  const sectionsRef = useRef({});
  const transitions = {
    beforeInitial_1: [
      -0.06808764879931334, -1.5449387745716945, 0.7103029254069069,
      0.03552377136260335, -0.3337674509633076, -0.37059054270938097,
    ],

    initial: [
      -0.5209254124674925, 0.19988313790279258, -0.8747281477646786,
      -0.0012977991424484702, 0.1998834044732348, 0.006703755184602208,
    ],
    second: [
      0.2949203315834694, -0.07738945576186529, 0.03574288855592378,
      -0.21735715497009567, -1.1102230246251565e-16, -0.4502842071217979,
    ],
  };

  const OnScrollTransitions = {
    initial: {
      lookAt: [
        -0.5209254124674925, 0.19988313790279258, -0.8747281477646786,
        -0.0012977991424484702, 0.1998834044732348, 0.006703755184602208,
      ],
      content: {
        title: "Precision Engineering",
        subtitle: "World-class gear solutions engineered for durability, performance, and innovation.",
        description: "Our cutting-edge manufacturing processes ensure every gear meets the highest standards of quality and precision.",
      },
      TextPosition: [2, -.5, 1],
    },
    first: {
      lookAt: [
        -0.38642244773401635, 0.3759033470989992, 0.36350865819551104,
        0.06848732806569334, 0.1998834044732348, 0.19413383820369357,
      ],
      content: {
        title: "Advanced Materials",
        subtitle: "Utilizing state-of-the-art alloys and composites",
        description: "Each component is crafted from premium materials selected for their strength, durability, and performance characteristics.",
      },
      TextPosition: [-.2, 1, 1],
    },
    second: {
      lookAt: [
        0.1500745930166332, 0.3677313982034494, -0.459255918475379,
        0.05699003467992252, 0.38790368164267286, 0.26133642459684675,
      ],
      content: {
        title: "Quality Assurance",
        subtitle: "Rigorous testing and validation processes",
        description: "Every gear undergoes comprehensive testing to ensure it meets our exacting standards for performance and reliability.",
      },
      TextPosition: [-0.3, 0, 0.06],
    },
    third: {
      lookAt: [
        0.38590084862459556, 0.3081350926373093, 0.2161158406650793,
        -0.3148639123909522, -0.15282672062333189, 0.015704661807323328,
      ],
      content: {
        title: "Innovation Hub",
        subtitle: "Pushing the boundaries of mechanical engineering",
        description: "Our research and development team continuously explores new technologies and methodologies to advance gear design.",
      },
      TextPosition: [0, 0, 0],
    },
    fourth: {
      lookAt: [
        0.13625357610618688, -0.7432934193619714, 0.4533857737654593, -0.314864,
        -0.152827, 0.015705,
      ],
      content: {
        title: "Global Reach",
        subtitle: "Serving industries worldwide",
        description: "From automotive to aerospace, our gears power critical applications across diverse industries around the globe.",
      },
      TextPosition: [0, 0, 0],
    },
    fifth: {
      lookAt: [
        -0.15875237502847472, 0.37701563613116806, 0.7358559994218781,
        -0.11030747645975231, 0.0302975353711539, -0.052281891168915844,
      ],
      content: {
        title: "Sustainability",
        subtitle: "Committed to environmental responsibility",
        description: "Our manufacturing processes prioritize sustainability while maintaining the highest quality standards.",
      },
      TextPosition: [0, 0, 0],
    },
    sixth: {
      lookAt: [
        -0.9052724263439202, 0.3498548200848187, -0.1504427510824468,
        -0.11030747645975231, 0.0302975353711539, -0.052281891168915844,
      ],
      content: {
        title: "Custom Solutions",
        subtitle: "Tailored engineering for unique requirements",
        description: "We work closely with clients to develop custom gear solutions that meet their specific application needs.",
      },
      TextPosition: [0, 0, 0],
    },
    seventh: {
      lookAt: [
        -0.15132284020129638, 0.45594825741499867, -0.8011883519085558,
        -0.11030747645975231, 0.0302975353711539, -0.052281891168915844,
      ],
      content: {
        title: "Future Forward",
        subtitle: "Leading the next generation of gear technology",
        description: "Join us as we continue to innovate and shape the future of precision mechanical engineering.",
      },
      TextPosition: [0, 0, 0],
    },
  };

  useControls("OnScrollTransitions", {
    first: button((v) => {
      cameraControlsRef.current.setLookAt(
        ...OnScrollTransitions.first.lookAt,
        true
      );
    }),
    second: button((v) => {
      cameraControlsRef.current.setLookAt(
        ...OnScrollTransitions.second.lookAt,
        true
      );
    }),
    third: button((v) => {
      cameraControlsRef.current.setLookAt(
        ...OnScrollTransitions.third.lookAt,
        true
      );
    }),
  });
  useControls({
    helper: button((v) => {
      console.log([
        ...cameraControlsRef.current.getPosition(),
        ...cameraControlsRef.current.getTarget(),
      ]);
    }),
  });

  useControls("Settings", {
    smoothTime: {
      value: 0.8,
      min: 0.01,
      max: 1,
      step: 0.01,
      onChange: (v) => {
        if (cameraControlsRef.current) {
          cameraControlsRef.current.smoothTime = v;
        }
      },
    },
  });

  useControls("Dolly", {
    in: button((v) => {
      cameraControlsRef.current.dolly(0.3, true);
    }),
    out: button((v) => {
      cameraControlsRef.current.dolly(-0.3, true);
    }),
  });

  useControls("Truck", {
    up: button((v) => {
      cameraControlsRef.current.truck(0, 0.2, true);
    }),
    down: button((v) => {
      cameraControlsRef.current.truck(0, -0.2, true);
    }),
    left: button((v) => {
      cameraControlsRef.current.truck(0.2, 0, true);
    }),
    right: button((v) => {
      cameraControlsRef.current.truck(-0.2, 0, true);
    }),
    diagonalUp: button((v) => {
      cameraControlsRef.current.truck(0.2, 0.2, true);
    }),
    diagonalDown: button((v) => {
      cameraControlsRef.current.truck(-0.2, -0.2, true);
    }),
  });

  useControls("Rotate", {
    up: button((v) => {
      cameraControlsRef.current.rotate(0, 0.5, true);
    }),
    down: button((v) => {
      cameraControlsRef.current.rotate(0, -0.5, true);
    }),
    left: button((v) => {
      cameraControlsRef.current.rotate(0.5, 0, true);
    }),
    right: button((v) => {
      cameraControlsRef.current.rotate(-0.5, 0, true);
    }),
  });

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "+=700%",
        scrub: 1.5,
        markers: true,
        pin: true,
        anticipatePin: 1,
        pinSpacing: true,
        onUpdate: (self) => {
          const progress = self.progress;
          const totalSections = 8;
          const currentSection = Math.floor(progress * totalSections);
          const sectionProgress = (progress * totalSections) % 1;

          // Handle section transitions with fade effects
          const sectionNames = ["initial", "first", "second", "third", "fourth", "fifth", "sixth", "seventh"];

          // Fade out all sections first
          sectionNames.forEach((sectionName, index) => {
            const sectionElement = sectionsRef.current[sectionName];
            if (sectionElement) {
              if (index === currentSection) {
                // Only start fading in current section if previous section is fully faded out
                if (currentSection > 0) {
                  const prevSectionElement = sectionsRef.current[sectionNames[currentSection - 1]];
                  const prevOpacity = prevSectionElement ? gsap.getProperty(prevSectionElement, "opacity") : 0;
                  
                  if (prevOpacity <= 0.1) {
                    // Previous section is mostly faded out, start fading in current section
                    gsap.to(sectionElement, {
                      opacity: Math.min(1, (sectionProgress - 0.1) * 2), // Accelerate fade in after 0.1 progress
                      duration: 0.5,
                      ease: "power2.out",
                    });
                  } else {
                    // Keep current section faded out while previous is still visible
                    gsap.to(sectionElement, {
                      opacity: 0,
                      duration: 0.3,
                      ease: "power2.out",
                    });
                  }
                } else {
                  // First section can fade in normally
                  gsap.to(sectionElement, {
                    opacity: 1,
                    duration: 0.1,
                    ease: "power2.out",
                  });
                }
              } else if (index === currentSection - 1) {
                // Previous section - fade out completely before next section starts
                gsap.to(sectionElement, {
                  opacity: Math.max(0, 1 - sectionProgress * 1.5), // Faster fade out
                  delay: 0.3,
                  duration: 0.3,
                  ease: "power2.in",
                });
              } else {
                // All other sections - ensure they're faded out
                gsap.to(sectionElement, {
                  opacity: 0,
                  duration: 0.3,
                  ease: "power2.out",
                });
              }
            }
          });

          // Handle 3D text visibility (keeping original functionality)
          Object.keys(textsRef.current).forEach((key) => {
            if (textsRef.current[key]) {
              gsap.to(textsRef.current[key], {
                opacity: 0,
                duration: 0.3,
              });
            }
          });

          const currentTextRef = textsRef.current[sectionNames[currentSection]];
          if (currentTextRef) {
            gsap.to(currentTextRef, {
              opacity: 1,
              duration: 0.5,
            });
          }
        },
      },
    });

    const updateCamera = (position, target) => {
      if (!cameraControlsRef.current) return;
      cameraControlsRef.current.setPosition(
        position[0],
        position[1],
        position[2],
        false
      );
      cameraControlsRef.current.setTarget(
        target[0],
        target[1],
        target[2],
        false
      );
    };

    const getPositionAndTarget = (lookAt) => ({
      position: [lookAt[0], lookAt[1], lookAt[2]],
      target: [lookAt[3], lookAt[4], lookAt[5]],
    });

    const positions = {
      initial: getPositionAndTarget(OnScrollTransitions.initial.lookAt),
      first: getPositionAndTarget(OnScrollTransitions.first.lookAt),
      second: getPositionAndTarget(OnScrollTransitions.second.lookAt),
      third: getPositionAndTarget(OnScrollTransitions.third.lookAt),
      fourth: getPositionAndTarget(OnScrollTransitions.fourth.lookAt),
      fifth: getPositionAndTarget(OnScrollTransitions.fifth.lookAt),
      sixth: getPositionAndTarget(OnScrollTransitions.sixth.lookAt),
      seventh: getPositionAndTarget(OnScrollTransitions.seventh.lookAt),
    };

    const cameraProxy = {
      px: positions.initial.position[0],
      py: positions.initial.position[1],
      pz: positions.initial.position[2],
      tx: positions.initial.target[0],
      ty: positions.initial.target[1],
      tz: positions.initial.target[2],
    };

    tl.to(
      cameraProxy,
      {
        px: positions.first.position[0],
        py: positions.first.position[1],
        pz: positions.first.position[2],
        tx: positions.first.target[0],
        ty: positions.first.target[1],
        tz: positions.first.target[2],
        duration: 1,
        ease: "none",
        onUpdate: () =>
          updateCamera(
            [cameraProxy.px, cameraProxy.py, cameraProxy.pz],
            [cameraProxy.tx, cameraProxy.ty, cameraProxy.tz]
          ),
      },
      0
    )
      .to(
        cameraProxy,
        {
          px: positions.second.position[0],
          py: positions.second.position[1],
          pz: positions.second.position[2],
          tx: positions.second.target[0],
          ty: positions.second.target[1],
          tz: positions.second.target[2],
          duration: 1,
          ease: "none",
          onUpdate: () =>
            updateCamera(
              [cameraProxy.px, cameraProxy.py, cameraProxy.pz],
              [cameraProxy.tx, cameraProxy.ty, cameraProxy.tz]
            ),
        },
        1
      )
      .to(
        cameraProxy,
        {
          px: positions.third.position[0],
          py: positions.third.position[1],
          pz: positions.third.position[2],
          tx: positions.third.target[0],
          ty: positions.third.target[1],
          tz: positions.third.target[2],
          duration: 1,
          ease: "none",
          onUpdate: () =>
            updateCamera(
              [cameraProxy.px, cameraProxy.py, cameraProxy.pz],
              [cameraProxy.tx, cameraProxy.ty, cameraProxy.tz]
            ),
        },
        2
      )
      .to(
        cameraProxy,
        {
          px: positions.fourth.position[0],
          py: positions.fourth.position[1],
          pz: positions.fourth.position[2],
          tx: positions.fourth.target[0],
          ty: positions.fourth.target[1],
          tz: positions.fourth.target[2],
          duration: 1,
          ease: "none",
          onUpdate: () =>
            updateCamera(
              [cameraProxy.px, cameraProxy.py, cameraProxy.pz],
              [cameraProxy.tx, cameraProxy.ty, cameraProxy.tz]
            ),
        },
        3
      )
      .to(
        cameraProxy,
        {
          px: positions.fifth.position[0],
          py: positions.fifth.position[1],
          pz: positions.fifth.position[2],
          tx: positions.fifth.target[0],
          ty: positions.fifth.target[1],
          tz: positions.fifth.target[2],
          duration: 1,
          ease: "none",
          onUpdate: () =>
            updateCamera(
              [cameraProxy.px, cameraProxy.py, cameraProxy.pz],
              [cameraProxy.tx, cameraProxy.ty, cameraProxy.tz]
            ),
        },
        4
      )
      .to(
        cameraProxy,
        {
          px: positions.sixth.position[0],
          py: positions.sixth.position[1],
          pz: positions.sixth.position[2],
          tx: positions.sixth.target[0],
          ty: positions.sixth.target[1],
          tz: positions.sixth.target[2],
          duration: 1,
          ease: "none",
          onUpdate: () =>
            updateCamera(
              [cameraProxy.px, cameraProxy.py, cameraProxy.pz],
              [cameraProxy.tx, cameraProxy.ty, cameraProxy.tz]
            ),
        },
        5
      )
      .to(
        cameraProxy,
        {
          px: positions.seventh.position[0],
          py: positions.seventh.position[1],
          pz: positions.seventh.position[2],
          tx: positions.seventh.target[0],
          ty: positions.seventh.target[1],
          tz: positions.seventh.target[2],
          duration: 1,
          ease: "none",
          onUpdate: () =>
            updateCamera(
              [cameraProxy.px, cameraProxy.py, cameraProxy.pz],
              [cameraProxy.tx, cameraProxy.ty, cameraProxy.tz]
            ),
        },
        6
      );
  }, [cameraControlsRef.current]);

  const intro = async () => {
    if (cameraControlsRef.current) {
      console.log("call");
      await cameraControlsRef.current.setLookAt(
        ...transitions.beforeInitial_1,
        true
      );
      await cameraControlsRef.current.setLookAt(...transitions.initial, true);
      cameraControlsRef.current.smoothTime = 0.8;

      isIntroDone.current = true;
    }
  };

  function VideoMaterial({ src }) {
    const texture = useVideoTexture(src);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.x = -1;
    texture.offset.x = 1;

    return (
      <meshStandardMaterial
        map={texture}
        side={THREE.DoubleSide}
        toneMapped={false}
        transparent
        opacity={0.9}
      />
    );
  }

  function RoundedRectGeometry({ width, height, radius, ...props }) {
    // Create a rounded rectangle shape
    const shape = React.useMemo(() => {
      const shape = new THREE.Shape();
      const w = width;
      const h = height;
      const r = Math.min(radius, w / 2, h / 2);
      shape.moveTo(-w / 2 + r, -h / 2);
      shape.lineTo(w / 2 - r, -h / 2);
      shape.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
      shape.lineTo(w / 2, h / 2 - r);
      shape.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
      shape.lineTo(-w / 2 + r, h / 2);
      shape.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
      shape.lineTo(-w / 2, -h / 2 + r);
      shape.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
      return shape;
    }, [width, height, radius]);
    return <shapeGeometry args={[shape]} {...props} />;
  }

  const HeroText = () => {
    const { positionx, positiony, positionz, fontSize } = useControls(
      "HeroText",
      {
        positionx: {
          value: 0.45,
          min: -2,
          max: 2,
          step: 0.01,
        },
        positiony: {
          value: 0,
          min: -2,
          max: 2,
          step: 0.01,
        },
        positionz: {
          value: 0,
          min: -2,
          max: 2,
          step: 0.01,
        },
        fontSize: {
          value: 0.04,
          min: 0.01,
          max: 0.2,
          step: 0.01,
        },
      }
    );

    const heroTextRef = useRef(null);

    useFrame(() => {
      if (heroTextRef.current) {
        if (isIntroDone.current == true) {
          heroTextRef.current.visible = true;
        }
      }
    });

    return (
      <Billboard
        follow={true}
        lockX={false}
        lockY={false}
        lockZ={false}
        ref={heroTextRef}
        visible={false}
      >
        <group opacity={0}>
          <Text
            position={[-0.8, -0.05, 0.06]}
            // position={[positionx, positiony, positionz]}
            // fontSize={fontSize}
            fontSize={0.08}
            anchorX="center"
            anchorY="middle"
            characters="abcdefghijklmnopqrstuvwxyz"
            curveSegments={32}
            bevelEnabled={true}
            bevelThickness={0.03}
            bevelSize={0.02}
            bevelSegments={5}
            height={0.1}
            renderOrder={1}
            depthTest={true}
            depthWrite={true}
          >
            <meshStandardMaterial
              color="white"
              metalness={0.3}
              roughness={0.2}
              emissive="#444"
              emissiveIntensity={0.5}
              side={THREE.FrontSide}
              transparent={false}
              depthTest={true}
              depthWrite={true}
            />
            Precision Engineering
          </Text>
          <Text
            position={[-0.85, -0.19, 0]}
            fontSize={0.03}
            anchorX="center"
            anchorY="middle"
            characters="abcdefghijklmnopqrstuvwxyz"
            width={1}
            maxWidth={0.8}
            textAlign="center"
            whiteSpace="normal"
            overflowWrap="break-word"
          >
            <meshStandardMaterial
              color="white"
              metalness={0.3}
              roughness={0.2}
              emissive="#444"
              emissiveIntensity={0.5}
              side={THREE.FrontSide}
              transparent={false}
              depthTest={true}
              depthWrite={true}
            />
            World-class gear solutions engineered for durability, performance,
            and innovation.
          </Text>

          {/* 16:9 aspect ratio, e.g., width=1.6, height=0.9, with 0.1 radius */}
          {/* <group position={[-0.85, 0.28, 0]} rotation={[0, 0, 0]}>
          <mesh scale={0.2}>
          <RoundedRectGeometry width={4} height={2} radius={0.3} />
          <VideoMaterial src="/video/promo.webm" />
          </mesh>
          </group> */}
        </group>
      </Billboard>
    );
  };


  const HTMLOverlays = () => {
    const sectionNames = ["initial", "first", "second", "third", "fourth", "fifth", "sixth", "seventh"];

    return (
      <div className="absolute inset-0 pointer-events-none z-10">
        {sectionNames.map((sectionName, index) => {
          if(index === 0) return null;
          const content = OnScrollTransitions[sectionName]?.content;
          if (!content) return null;

          return (
            <div
              key={sectionName}
              ref={(el) => (sectionsRef.current[sectionName] = el)}
              className="absolute inset-0 flex items-center justify-start opacity-0"
              style={{
                background: index === 0 ? "transparent" : "rgba(0, 0, 0, 0.1)",
                backdropFilter: index === 0 ? "none" : "blur(2px)",
              }}
            >
              <div className="max-w-2xl mx-auto px-8 lg:px-16">
                <div className="text-left space-y-6">
                  <h1 className="text-4xl lg:text-6xl font-bold text-white leading-tight">{content.title}</h1>
                  <h2 className="text-xl lg:text-2xl text-gray-200 font-light">{content.subtitle}</h2>
                  <p className="text-lg text-gray-300 leading-relaxed max-w-xl">{content.description}</p>
                  <div className="flex items-center space-x-4 pt-4">
                    <div className="w-12 h-1 bg-white rounded-full"></div>
                    <span className="text-sm text-gray-400 font-medium">
                      {String(index + 1).padStart(2, "0")} / {String(sectionNames.length).padStart(2, "0")}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="w-full h-[800vh] relative">
      <div
        ref={containerRef}
        className="w-full h-screen p-5 flex items-center justify-center sticky top-0"
      >
        <div className="w-full h-full rounded-[3rem] bg-[#252525] bg-gradient-to-tr from-[#101010] to-[#252525] from-[0%] to-[100%] [--tw-gradient-angle:15deg] relative overflow-hidden">
          <Loader containerStyles={{ zIndex: 1000 }} />
          
          {/* HTML Overlays */}
          <HTMLOverlays />

          {/* 3D Canvas */}
          <Canvas shadows dpr={[1, 2]} style={{ pointerEvents: "none" }}>
            <ambientLight intensity={4} />
            <spotLight
              position={[1, 5, 3]}
              angle={0.2}
              penumbra={1}
              intensity={3}
              castShadow
              shadow-mapSize={2048}
            />
            <spotLight
              position={[0, 10, -10]}
              intensity={2}
              angle={0.04}
              penumbra={2}
              castShadow
              shadow-mapSize={1024}
            />
            <Suspense fallback={null}>
              {/* <Float> */}
                <DracoScene
                  cameraControlsRef={cameraControlsRef}
                  intro={intro}
                />
              {/* </Float> */}

              <ContactShadows
                frames={1}
                rotation-x={[Math.PI / 2]}
                position={[0, -0.4, 0]}
                far={1}
                width={1.5}
                height={1.5}
                blur={0.2}
              />
              <Environment preset="studio" />
              <BakeShadows />
            </Suspense>
            <CameraControls
              ref={cameraControlsRef}
              smoothTime={0.4}
              // mouseButtons={{
              //   wheel: null,
              //   middle: null,
              //   right: null,
              //   left: null
              // }}
              // touches={{
              //   one: null,
              //   two: null,
              //   three: null
              // }}
              // enableZoom={false}
              // enablePan={false}
              // enableRotate={false}
            />
            {isIntroDone && <HeroText />}
          </Canvas>
        </div>
      </div>
    </div>
  );
};

export { Hero };
