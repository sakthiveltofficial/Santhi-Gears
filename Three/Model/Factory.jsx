"use client";
import React, { useRef } from 'react'
import { useGLTF, useAnimations } from '@react-three/drei'

export function Factory(props) {
  const group = useRef()
  const { nodes, materials, animations } = useGLTF('/model/geometry_panic__factory/scene.gltf')
  const { actions } = useAnimations(animations, group)
  return (
    <group ref={group} {...props} dispose={null}>
      <group name="Sketchfab_Scene">
        <group name="Sketchfab_model" rotation={[-Math.PI / 2, 0, 0]}>
          <group name="root">
            <group name="GLTF_SceneRootNode" rotation={[Math.PI / 2, 0, 0]}>
              <group
                name="b_w002_0"
                position={[10.008, -1.435, -6.998]}
                rotation={[Math.PI / 2, 1.571, 0]}
                scale={0.864}>
                <mesh
                  name="Object_4"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_4.geometry}
                  material={materials.robo}
                />
              </group>
              <group
                name="elevator002_1"
                position={[9.063, -1.351, -6.995]}
                rotation={[0, Math.PI / 2, 0]}
                scale={0.864}>
                <mesh
                  name="Object_6"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_6.geometry}
                  material={materials.robo}
                />
              </group>
              <group
                name="eye002_2"
                position={[9.328, -0.568, -6.995]}
                rotation={[0, Math.PI / 2, 0]}
                scale={0.864}>
                <mesh
                  name="Object_8"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_8.geometry}
                  material={materials.robo}
                />
              </group>
              <group
                name="f_w002_3"
                position={[9.429, -1.435, -6.998]}
                rotation={[Math.PI / 2, 1.571, 0]}
                scale={0.864}>
                <mesh
                  name="Object_10"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_10.geometry}
                  material={materials.robo}
                />
              </group>
              <group
                name="robo_base002_4"
                position={[9.799, -1.074, -6.995]}
                rotation={[-Math.PI, 0, -Math.PI]}
                scale={0.864}>
                <mesh
                  name="Object_12"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_12.geometry}
                  material={materials.robo}
                />
              </group>
              <group name="flor_plate_5" position={[0, 0.298, 0]}>
                <mesh
                  name="Object_14"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_14.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate003_6" position={[3, 0.298, 0]}>
                <mesh
                  name="Object_16"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_16.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate004_7" position={[4, 0.298, 0]}>
                <mesh
                  name="Object_18"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_18.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate005_8" position={[5, 0.298, 0]}>
                <mesh
                  name="Object_20"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_20.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate010_9" position={[10, 0.298, 0]}>
                <mesh
                  name="Object_22"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_22.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="1_flor_plate011_10" position={[11, 0.298, 0]}>
                <mesh
                  name="Object_24"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_24.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate012_11" position={[0, 0.298, -1]}>
                <mesh
                  name="Object_26"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_26.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate013_12" position={[1, 0.298, -1]}>
                <mesh
                  name="Object_28"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_28.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate014_13" position={[2, 0.298, -1]}>
                <mesh
                  name="Object_30"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_30.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate015_14" position={[3, 0.298, -1]}>
                <mesh
                  name="Object_32"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_32.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate016_15" position={[4, 0.298, -1]}>
                <mesh
                  name="Object_34"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_34.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate017_16" position={[5, 0.298, -1]}>
                <mesh
                  name="Object_36"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_36.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate018_17" position={[6, 0.298, -1]}>
                <mesh
                  name="Object_38"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_38.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate022_18" position={[10, 0.298, -1]}>
                <mesh
                  name="Object_40"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_40.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate024_19" position={[0, 0.298, -2]}>
                <mesh
                  name="Object_42"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_42.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate026_20" position={[2, 0.298, -2]}>
                <mesh
                  name="Object_44"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_44.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate027_21" position={[3, 0.298, -2]}>
                <mesh
                  name="Object_46"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_46.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate028_22" position={[4, 0.298, -4]}>
                <mesh
                  name="Object_48"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_48.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate029_23" position={[5, 0.298, -4]}>
                <mesh
                  name="Object_50"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_50.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate030_24" position={[6, 0.298, -2]}>
                <mesh
                  name="Object_52"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_52.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate031_25" position={[7, 0.298, -2]}>
                <mesh
                  name="Object_54"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_54.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate032_26" position={[8, 0.298, 0]}>
                <mesh
                  name="Object_56"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_56.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate033_27" position={[9, 0.298, 0]}>
                <mesh
                  name="Object_58"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_58.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate039_28" position={[3, 0.298, -3]}>
                <mesh
                  name="Object_60"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_60.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate041_29" position={[4, 3.298, -5]}>
                <mesh
                  name="Object_62"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_62.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate042_30" position={[6, 0.298, -3]}>
                <mesh
                  name="Object_64"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_64.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate043_31" position={[7, 0.298, -3]}>
                <mesh
                  name="Object_66"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_66.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate044_32" position={[8, 0.298, -3]}>
                <mesh
                  name="Object_68"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_68.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate045_33" position={[9, 0.298, -3]}>
                <mesh
                  name="Object_70"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_70.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate047_34" position={[11, 0.298, -3]}>
                <mesh
                  name="Object_72"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_72.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate051_35" position={[3, 0.298, -4]}>
                <mesh
                  name="Object_74"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_74.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate052_36" position={[5, 3.298, -5]}>
                <mesh
                  name="Object_76"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_76.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate054_37" position={[6, 0.298, -4]}>
                <mesh
                  name="Object_78"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_78.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate056_38" position={[8, 0.298, -4]}>
                <mesh
                  name="Object_80"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_80.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate057_39" position={[9, 0.298, -4]}>
                <mesh
                  name="Object_82"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_82.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate058_40" position={[10, 0.298, -4]}>
                <mesh
                  name="Object_84"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_84.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate059_41" position={[11, 0.298, -4]}>
                <mesh
                  name="Object_86"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_86.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate060_42" position={[0, 0.298, -5]}>
                <mesh
                  name="Object_88"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_88.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate061_43" position={[1, 0.298, -5]}>
                <mesh
                  name="Object_90"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_90.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate064_44" position={[4, 0.298, -5]}>
                <mesh
                  name="Object_92"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_92.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate065_45" position={[5, 0.298, -5]}>
                <mesh
                  name="Object_94"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_94.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate066_46" position={[6, 0.298, -5]}>
                <mesh
                  name="Object_96"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_96.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate068_47" position={[8, 0.298, -5]}>
                <mesh
                  name="Object_98"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_98.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate069_48" position={[9, 0.298, -5]}>
                <mesh
                  name="Object_100"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_100.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate070_49" position={[10, 0.298, -5]}>
                <mesh
                  name="Object_102"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_102.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate071_50" position={[11, 0.298, -5]}>
                <mesh
                  name="Object_104"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_104.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate072_51" position={[0, 0.298, -6]}>
                <mesh
                  name="Object_106"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_106.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate073_52" position={[1, 0.298, -6]}>
                <mesh
                  name="Object_108"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_108.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate074_53" position={[2, 0.298, -6]}>
                <mesh
                  name="Object_110"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_110.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate075_54" position={[3, 0.298, -6]}>
                <mesh
                  name="Object_112"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_112.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate077_55" position={[5, 0.298, -6]}>
                <mesh
                  name="Object_114"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_114.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate078_56" position={[6, 0.298, -6]}>
                <mesh
                  name="Object_116"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_116.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate079_57" position={[7, 0.298, -6]}>
                <mesh
                  name="Object_118"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_118.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate080_58" position={[8, 0.298, -6]}>
                <mesh
                  name="Object_120"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_120.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate081_59" position={[9, 0.298, -6]}>
                <mesh
                  name="Object_122"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_122.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate083_60" position={[11, 0.298, -6]}>
                <mesh
                  name="Object_124"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_124.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate084_61" position={[0, 0.298, -7]}>
                <mesh
                  name="Object_126"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_126.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate085_62" position={[1, 0.298, -7]}>
                <mesh
                  name="Object_128"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_128.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate090_63" position={[6, 0.298, -7]}>
                <mesh
                  name="Object_130"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_130.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate094_64" position={[4, 3.298, -10]}>
                <mesh
                  name="Object_132"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_132.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate095_65" position={[11, 0.298, -7]}>
                <mesh
                  name="Object_134"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_134.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate096_66" position={[0, 0.298, -8]}>
                <mesh
                  name="Object_136"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_136.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate097_67" position={[1, 0.298, -8]}>
                <mesh
                  name="Object_138"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_138.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate098_68" position={[5, 3.298, -10]}>
                <mesh
                  name="Object_140"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_140.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate100_69" position={[4, 0.298, -8]}>
                <mesh
                  name="Object_142"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_142.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate102_70" position={[6, 0.298, -8]}>
                <mesh
                  name="Object_144"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_144.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate105_71" position={[9, 0.298, -8]}>
                <mesh
                  name="Object_146"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_146.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate112_72" position={[4, 0.298, -9]}>
                <mesh
                  name="Object_148"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_148.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate114_73" position={[6, 0.298, -9]}>
                <mesh
                  name="Object_150"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_150.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate115_74" position={[7, 0.298, -9]}>
                <mesh
                  name="Object_152"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_152.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate116_75" position={[8, 0.298, -9]}>
                <mesh
                  name="Object_154"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_154.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate117_76" position={[9, 0.298, -9]}>
                <mesh
                  name="Object_156"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_156.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate124_77" position={[4, 0.298, -10]}>
                <mesh
                  name="Object_158"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_158.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate125_78" position={[5, 0.298, -10]}>
                <mesh
                  name="Object_160"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_160.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate128_79" position={[8, 0.298, -10]}>
                <mesh
                  name="Object_162"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_162.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate129_80" position={[9, 0.298, -10]}>
                <mesh
                  name="Object_164"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_164.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate130_81" position={[10, 0.298, -10]}>
                <mesh
                  name="Object_166"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_166.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate131_82" position={[11, 0.298, -10]}>
                <mesh
                  name="Object_168"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_168.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate135_83" position={[3, 0.298, -11]}>
                <mesh
                  name="Object_170"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_170.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate136_84" position={[4, 0.298, -11]}>
                <mesh
                  name="Object_172"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_172.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate141_85" position={[9, 0.298, -11]}>
                <mesh
                  name="Object_174"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_174.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate142_86" position={[10, 0.298, -11]}>
                <mesh
                  name="Object_176"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_176.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate143_87" position={[11, 0.298, -11]}>
                <mesh
                  name="Object_178"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_178.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate149_88" position={[1, 3.298, -7]}>
                <mesh
                  name="Object_180"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_180.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate156_89" position={[1, 3.298, -8]}>
                <mesh
                  name="Object_182"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_182.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate171_90" position={[4, 3.298, -11]}>
                <mesh
                  name="Object_184"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_184.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate172_91" position={[5, 3.298, -11]}>
                <mesh
                  name="Object_186"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_186.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate179_92" position={[4, 3.298, -13]}>
                <mesh
                  name="Object_188"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_188.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate180_93" position={[5, 3.298, -13]}>
                <mesh
                  name="Object_190"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_190.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate183_94" position={[4, 3.298, -14]}>
                <mesh
                  name="Object_192"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_192.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate184_95" position={[5, 3.298, -14]}>
                <mesh
                  name="Object_194"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_194.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate186_96" position={[-2, 3.298, -7]}>
                <mesh
                  name="Object_196"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_196.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate187_97" position={[-2, 3.298, -8]}>
                <mesh
                  name="Object_198"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_198.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate188_98" position={[-3, 3.298, -7]}>
                <mesh
                  name="Object_200"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_200.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate189_99" position={[-3, 3.298, -8]}>
                <mesh
                  name="Object_202"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_202.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate197_100" position={[11, 6.298, -8]}>
                <mesh
                  name="Object_204"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_204.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate198_101" position={[11, 6.298, -9]}>
                <mesh
                  name="Object_206"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_206.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate199_102" position={[11, 6.298, -10]}>
                <mesh
                  name="Object_208"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_208.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate200_103" position={[11, 6.298, -11]}>
                <mesh
                  name="Object_210"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_210.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate201_104" position={[10, 6.298, -9]}>
                <mesh
                  name="Object_212"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_212.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate202_105" position={[10, 6.298, -10]}>
                <mesh
                  name="Object_214"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_214.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate203_106" position={[10, 6.298, -11]}>
                <mesh
                  name="Object_216"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_216.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate204_107" position={[10, 6.298, -8]}>
                <mesh
                  name="Object_218"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_218.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate205_108" position={[9, 6.298, -8]}>
                <mesh
                  name="Object_220"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_220.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate206_109" position={[10, 6.298, -7]}>
                <mesh
                  name="Object_222"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_222.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate207_110" position={[9, 6.298, -7]}>
                <mesh
                  name="Object_224"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_224.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate113_111" position={[5, 0.298, -9]}>
                <mesh
                  name="Object_226"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_226.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group
                name="flor_plate001_112"
                position={[1, 0.298, 0]}
                rotation={[0, Math.PI / 2, 0]}>
                <mesh
                  name="Object_228"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_228.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate009_113" position={[2, 0.298, -4]}>
                <mesh
                  name="Object_230"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_230.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group
                name="flor_plate021_114"
                position={[7, 0.298, -11]}
                rotation={[0, Math.PI / 2, 0]}>
                <mesh
                  name="Object_232"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_232.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="1_flor_plate023_115" position={[11, 0.298, -2]}>
                <mesh
                  name="Object_234"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_234.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group
                name="flor_plate025_116"
                position={[5, 0.298, -11]}
                rotation={[0, Math.PI / 2, 0]}>
                <mesh
                  name="Object_236"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_236.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate034_117" position={[10, 0.298, -3]}>
                <mesh
                  name="Object_238"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_238.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group
                name="flor_plate036_118"
                position={[6, 0.298, -10]}
                rotation={[0, Math.PI / 2, 0]}>
                <mesh
                  name="Object_240"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_240.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate037_119" position={[1, 0.298, -3]}>
                <mesh
                  name="Object_242"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_242.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group
                name="flor_plate040_120"
                position={[3, 3.298, -12]}
                rotation={[0, Math.PI / 2, 0]}>
                <mesh
                  name="Object_244"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_244.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate049_121" position={[3, 0.298, -10]}>
                <mesh
                  name="Object_246"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_246.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate050_122" position={[5, 0.298, -8]}>
                <mesh
                  name="Object_248"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_248.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group
                name="flor_plate053_123"
                position={[5, 3.298, -12]}
                rotation={[0, Math.PI / 2, 0]}>
                <mesh
                  name="Object_250"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_250.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate055_124" position={[7, 0.298, -5]}>
                <mesh
                  name="Object_252"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_252.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group
                name="flor_plate062_125"
                position={[2, 0.298, -5]}
                rotation={[0, Math.PI / 2, 0]}>
                <mesh
                  name="Object_254"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_254.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate087_126" position={[3, 3.298, -14]}>
                <mesh
                  name="Object_256"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_256.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate088_127" position={[6, 3.298, -11]}>
                <mesh
                  name="Object_258"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_258.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate089_128" position={[6, 3.298, -9]}>
                <mesh
                  name="Object_260"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_260.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate093_129" position={[6, 3.298, -7]}>
                <mesh
                  name="Object_262"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_262.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate099_130" position={[6, 3.298, -14]}>
                <mesh
                  name="Object_264"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_264.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate101_131" position={[3, 3.298, -11]}>
                <mesh
                  name="Object_266"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_266.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group
                name="flor_plate103_132"
                position={[-1, 3.298, -7]}
                rotation={[0, Math.PI / 2, 0]}>
                <mesh
                  name="Object_268"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_268.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group
                name="flor_plate104_133"
                position={[-1, 3.298, -8]}
                rotation={[0, Math.PI / 2, 0]}>
                <mesh
                  name="Object_270"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_270.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="1_flor_plate008_134" position={[8, 0.298, -1]}>
                <mesh
                  name="Object_272"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_272.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate020_135" position={[10, 0.298, -8]}>
                <mesh
                  name="Object_274"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_274.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate067_136" position={[4, 3.298, -6]}>
                <mesh
                  name="Object_276"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_276.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate076_137" position={[4, 3.298, -8]}>
                <mesh
                  name="Object_278"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_278.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="1_flor_plate006_138" position={[6, 0.298, 0]}>
                <mesh
                  name="Object_280"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_280.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group
                name="flor_plate007_139"
                position={[10, 0.298, -6]}
                rotation={[0, Math.PI / 2, 0]}>
                <mesh
                  name="Object_282"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_282.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group
                name="flor_plate019_140"
                position={[1, 0.298, -4]}
                rotation={[-Math.PI, 0, -Math.PI]}>
                <mesh
                  name="Object_284"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_284.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group
                name="flor_plate038_141"
                position={[4, 0.298, -6]}
                rotation={[0, Math.PI / 2, 0]}>
                <mesh
                  name="Object_286"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_286.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group
                name="flor_plate048_142"
                position={[3, 0.298, -8]}
                rotation={[-Math.PI, 0, -Math.PI]}>
                <mesh
                  name="Object_288"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_288.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group
                name="flor_plate082_143"
                position={[3, 3.298, -6]}
                rotation={[0, Math.PI / 2, 0]}>
                <mesh
                  name="Object_290"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_290.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="flor_plate086_144" position={[2, 3.298, -8]}>
                <mesh
                  name="Object_292"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_292.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="Cube005_145" position={[1.015, 1.808, -9.995]}>
                <mesh
                  name="Object_294"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_294.geometry}
                  material={materials.blocking_and_details}
                />
              </group>
              <group name="drenage_146" position={[1.015, 0.502, -9.995]}>
                <mesh
                  name="Object_296"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_296.geometry}
                  material={materials.blocking_and_details}
                />
              </group>
              <group
                name="Cube028_147"
                position={[0.155, 3.439, -0.85]}
                rotation={[-Math.PI, 0, -Math.PI]}>
                <mesh
                  name="Object_298"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_298.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="1_Cube040_148" position={[10.202, 5.723, -11.607]}>
                <mesh
                  name="Object_300"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_300.geometry}
                  material={materials.other_details}
                />
              </group>
              <group
                name="1_angle_flor_plate001_149"
                position={[3, 3.298, -5]}
                rotation={[0, -Math.PI / 2, 0]}>
                <mesh
                  name="Object_302"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_302.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="angle_flor_plate002_150" position={[11, 6.298, -7]}>
                <mesh
                  name="Object_304"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_304.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="angle_flor_plate053_151" position={[6, 3.298, -5]}>
                <mesh
                  name="Object_306"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_306.geometry}
                  material={materials.floor_block}
                />
              </group>
              <group name="wall_base_152" position={[-1, -0.088, -5.495]}>
                <mesh
                  name="Object_308"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_308.geometry}
                  material={materials.base_details}
                />
                <mesh
                  name="Object_309"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_309.geometry}
                  material={materials.material_0}
                />
              </group>
              <group name="floor_base_153" position={[-1, -0.185, -5.495]}>
                <mesh
                  name="Object_311"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_311.geometry}
                  material={materials.base_details}
                />
                <mesh
                  name="Object_312"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_312.geometry}
                  material={materials.material_0}
                />
              </group>
              <group name="Cylinder009_154" position={[-0.824, 1.438, -5.019]}>
                <mesh
                  name="Object_314"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_314.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="Cylinder010_155" position={[-0.824, 1.438, -2.013]}>
                <mesh
                  name="Object_316"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_316.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="Cylinder018_156" position={[-0.824, 1.438, -3.015]}>
                <mesh
                  name="Object_318"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_318.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="Cylinder021_157" position={[-0.824, 1.438, -4.017]}>
                <mesh
                  name="Object_320"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_320.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="Cylinder003_158" position={[-2.224, 1.438, -2.013]}>
                <mesh
                  name="Object_322"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_322.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="Cylinder022_159" position={[-2.224, 1.438, -3.015]}>
                <mesh
                  name="Object_324"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_324.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="Cylinder023_160" position={[-2.224, 1.438, -4.017]}>
                <mesh
                  name="Object_326"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_326.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="Cylinder024_161" position={[-2.224, 1.438, -5.019]}>
                <mesh
                  name="Object_328"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_328.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="Cube011_162" position={[0.002, 1.813, 0]} rotation={[0, Math.PI / 2, 0]}>
                <mesh
                  name="Object_330"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_330.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="Cube012_163" position={[0.002, 0.813, -1]}>
                <mesh
                  name="Object_332"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_332.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="Cube013_164" position={[5.002, 1.813, -6]}>
                <mesh
                  name="Object_334"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_334.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="Cube014_165" position={[8.002, 0.813, -11]}>
                <mesh
                  name="Object_336"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_336.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="Cube015_166" position={[11.002, 0.813, -11]}>
                <mesh
                  name="Object_338"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_338.geometry}
                  material={materials.other_details}
                />
              </group>
              <group
                name="Cube016_167"
                position={[11.002, 0.813, -9]}
                rotation={[0, -Math.PI / 2, 0]}>
                <mesh
                  name="Object_340"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_340.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="Cube017_168" position={[11.002, 7.813, -11]}>
                <mesh
                  name="Object_342"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_342.geometry}
                  material={materials.other_details}
                />
              </group>
              <group
                name="Cube018_169"
                position={[10.002, 6.813, -11]}
                rotation={[0, Math.PI / 2, 0]}>
                <mesh
                  name="Object_344"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_344.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="1_st_2_170" position={[-2.676, 2.058, -6.023]}>
                <mesh
                  name="Object_346"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_346.geometry}
                  material={materials.other_details}
                />
              </group>
              <group
                name="2_st_2_171"
                position={[-2.676, 2.057, -8.023]}
                rotation={[-Math.PI / 2, 0, 2.356]}>
                <mesh
                  name="Object_348"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_348.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="3_st_2_172" position={[-2.676, 2.058, -8.023]}>
                <mesh
                  name="Object_350"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_350.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="bulp_173" position={[0.423, 2.783, -10.482]}>
                <mesh
                  name="Object_352"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_352.geometry}
                  material={materials.toxic_and_glass}
                />
              </group>
              <group name="bulp001_174" position={[1.496, 2.783, -10.857]}>
                <mesh
                  name="Object_354"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_354.geometry}
                  material={materials.toxic_and_glass}
                />
              </group>
              <group name="bulp002_175" position={[1.159, 2.783, -10.064]}>
                <mesh
                  name="Object_356"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_356.geometry}
                  material={materials.toxic_and_glass}
                />
              </group>
              <group name="bulp003_176" position={[0.199, 2.783, -9.178]}>
                <mesh
                  name="Object_358"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_358.geometry}
                  material={materials.toxic_and_glass}
                />
              </group>
              <group name="bulp004_177" position={[1.379, 2.783, -9.319]}>
                <mesh
                  name="Object_360"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_360.geometry}
                  material={materials.toxic_and_glass}
                />
              </group>
              <group name="bulp005_178" position={[0.581, 2.801, -9.695]}>
                <mesh
                  name="Object_362"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_362.geometry}
                  material={materials.toxic_and_glass}
                />
              </group>
              <group name="bulp006_179" position={[0.157, 2.803, -10.915]}>
                <mesh
                  name="Object_364"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_364.geometry}
                  material={materials.toxic_and_glass}
                />
              </group>
              <group name="bulp007_180" position={[1.732, 2.783, -10.119]}>
                <mesh
                  name="Object_366"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_366.geometry}
                  material={materials.toxic_and_glass}
                />
              </group>
              <group name="BezierCurve002_181" position={[14.108, 2.819, -9.627]}>
                <mesh
                  name="Object_368"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_368.geometry}
                  material={materials.cable}
                />
              </group>
              <group name="BezierCurve003_182" position={[14.08, 2.775, -10.582]}>
                <mesh
                  name="Object_370"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_370.geometry}
                  material={materials.cable}
                />
              </group>
              <group name="BezierCurve004_183" position={[14.109, 1.012, -8.593]}>
                <mesh
                  name="Object_372"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_372.geometry}
                  material={materials.cable}
                />
              </group>
              <group name="BezierCurve005_184" position={[13.863, 1.012, -8.593]}>
                <mesh
                  name="Object_374"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_374.geometry}
                  material={materials.cable}
                />
              </group>
              <group name="BezierCurve006_185" position={[13.797, 1.012, -6.916]}>
                <mesh
                  name="Object_376"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_376.geometry}
                  material={materials.cable}
                />
              </group>
              <group name="BezierCurve007_186" position={[13.59, 1.012, -6.95]}>
                <mesh
                  name="Object_378"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_378.geometry}
                  material={materials.cable}
                />
              </group>
              <group name="BezierCurve008_187" position={[13.237, 0.493, -4.36]}>
                <mesh
                  name="Object_380"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_380.geometry}
                  material={materials.cable}
                />
              </group>
              <group name="BezierCurve009_188" position={[13.233, 0.493, -4.236]}>
                <mesh
                  name="Object_382"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_382.geometry}
                  material={materials.cable}
                />
              </group>
              <group name="BezierCurve010_189" position={[13.195, 0.493, -1.885]}>
                <mesh
                  name="Object_384"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_384.geometry}
                  material={materials.cable}
                />
              </group>
              <group name="BezierCurve011_190" position={[13.215, 0.493, -1.748]}>
                <mesh
                  name="Object_386"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_386.geometry}
                  material={materials.cable}
                />
              </group>
              <group name="BezierCurve012_191" position={[10.106, 0.393, 0.671]}>
                <mesh
                  name="Object_388"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_388.geometry}
                  material={materials.cable}
                />
              </group>
              <group
                name="BezierCurve013_192"
                position={[2.079, -1.941, 0.277]}
                rotation={[0, -1.474, 0]}>
                <mesh
                  name="Object_390"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_390.geometry}
                  material={materials.cable}
                />
              </group>
              <group
                name="BezierCurve014_193"
                position={[1.602, -1.877, 0.366]}
                rotation={[Math.PI, -1.396, Math.PI]}>
                <mesh
                  name="Object_392"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_392.geometry}
                  material={materials.cable}
                />
              </group>
              <group
                name="BezierCurve015_194"
                position={[1.069, -2.145, 0.161]}
                rotation={[Math.PI, -1.5, Math.PI]}>
                <mesh
                  name="Object_394"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_394.geometry}
                  material={materials.cable}
                />
              </group>
              <group name="BezierCurve016_195" position={[2.523, 8.092, -2.556]}>
                <mesh
                  name="Object_396"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_396.geometry}
                  material={materials.cable}
                />
              </group>
              <group name="BezierCurve017_196" position={[2.528, 8.066, -2.49]}>
                <mesh
                  name="Object_398"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_398.geometry}
                  material={materials.cable}
                />
              </group>
              <group
                name="BezierCurve018_197"
                position={[-0.279, 6.467, -8.937]}
                rotation={[0, 0.144, 0]}>
                <mesh
                  name="Object_400"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_400.geometry}
                  material={materials.cable}
                />
              </group>
              <group
                name="BezierCurve019_198"
                position={[-0.22, 6.789, -9.159]}
                rotation={[0, 0.144, 0]}>
                <mesh
                  name="Object_402"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_402.geometry}
                  material={materials.cable}
                />
              </group>
              <group
                name="BezierCurve020_199"
                position={[-0.22, 6.789, -7.45]}
                rotation={[0, 0.144, 0]}>
                <mesh
                  name="Object_404"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_404.geometry}
                  material={materials.cable}
                />
              </group>
              <group
                name="BezierCurve021_200"
                position={[-0.195, 4.213, -3.531]}
                rotation={[0, 0.144, 0]}>
                <mesh
                  name="Object_406"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_406.geometry}
                  material={materials.cable}
                />
              </group>
              <group name="Cube001_201" position={[3.015, 1.538, -5.995]}>
                <mesh
                  name="Object_408"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_408.geometry}
                  material={materials.blocking_and_details}
                />
              </group>
              <group name="Cube002_202" position={[6.015, 1.538, -5.995]}>
                <mesh
                  name="Object_410"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_410.geometry}
                  material={materials.blocking_and_details}
                />
              </group>
              <group name="Cylinder031_203" position={[10.505, 5.65, -14.009]}>
                <mesh
                  name="Object_412"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_412.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="Cube039_204" position={[10.516, 4.267, -13.99]}>
                <mesh
                  name="Object_414"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_414.geometry}
                  material={materials.other_details}
                />
              </group>
              <group
                name="Cube019_drop_205"
                position={[8.877, 3.178, -1.017]}
                rotation={[0, Math.PI / 2, 0]}
                scale={0}>
                <mesh
                  name="Object_416"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_416.geometry}
                  material={materials.other_details}
                />
              </group>
              <group
                name="Cube019_move_206"
                position={[8.011, 0.997, -1.002]}
                rotation={[0, Math.PI / 2, 0]}
                scale={0}>
                <mesh
                  name="Object_418"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_418.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="b_door_l_207" position={[4.606, 3.672, -12.66]}>
                <mesh
                  name="Object_420"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_420.geometry}
                  material={materials.blocking_and_details}
                />
              </group>
              <group name="b_door_r_208" position={[4.553, 4.696, -12.65]}>
                <mesh
                  name="Object_422"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_422.geometry}
                  material={materials.blocking_and_details}
                />
              </group>
              <group name="rail_border_209" position={[-1, -0.088, -5.495]}>
                <mesh
                  name="Object_424"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_424.geometry}
                  material={materials.blocking_and_details}
                />
              </group>
              <group name="press_border_210" position={[-0.991, -0.088, -5.495]}>
                <mesh
                  name="Object_426"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_426.geometry}
                  material={materials.blocking_and_details}
                />
              </group>
              <group name="big_door_border_211" position={[-1, -0.088, -5.495]}>
                <mesh
                  name="Object_428"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_428.geometry}
                  material={materials.blocking_and_details}
                />
              </group>
              <group name="small_door_border_212" position={[-0.743, 4.538, -7.5]}>
                <mesh
                  name="Object_430"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_430.geometry}
                  material={materials.blocking_and_details}
                />
              </group>
              <group name="big_door_inner_border_213" position={[-1, -0.088, -5.495]}>
                <mesh
                  name="Object_432"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_432.geometry}
                  material={materials.blocking_and_details}
                />
              </group>
              <group name="Cube010_214" position={[8.381, 1.788, -7.498]}>
                <mesh
                  name="Object_434"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_434.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="Cube051_215" position={[3.717, -0.947, 0.584]}>
                <mesh
                  name="Object_436"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_436.geometry}
                  material={materials.blocking_and_details}
                />
              </group>
              <group name="Cube052_216" position={[4.089, -1.208, 0.509]}>
                <mesh
                  name="Object_438"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_438.geometry}
                  material={materials.blocking_and_details}
                />
              </group>
              <group name="Cube053_217" position={[5.016, -0.365, 0.423]}>
                <mesh
                  name="Object_440"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_440.geometry}
                  material={materials.blocking_and_details}
                />
              </group>
              <group name="Cube054_218" position={[5.756, -0.303, 0.397]}>
                <mesh
                  name="Object_442"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_442.geometry}
                  material={materials.blocking_and_details}
                />
              </group>
              <group name="Cube055_219" position={[0.079, -0.947, 0.421]}>
                <mesh
                  name="Object_444"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_444.geometry}
                  material={materials.blocking_and_details}
                />
              </group>
              <group name="Cube056_220" position={[0.079, -0.148, 0.493]}>
                <mesh
                  name="Object_446"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_446.geometry}
                  material={materials.blocking_and_details}
                />
              </group>
              <group name="Cube057_221" position={[-0.581, -0.879, 0.443]}>
                <mesh
                  name="Object_448"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_448.geometry}
                  material={materials.blocking_and_details}
                />
              </group>
              <group name="Cube058_222" position={[3.216, -1.366, 0.462]}>
                <mesh
                  name="Object_450"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_450.geometry}
                  material={materials.blocking_and_details}
                />
              </group>
              <group name="Cube059_223" position={[6.205, -0.156, 0.503]}>
                <mesh
                  name="Object_452"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_452.geometry}
                  material={materials.blocking_and_details}
                />
              </group>
              <group
                name="Cube060_224"
                position={[11.537, -0.551, -5.217]}
                rotation={[0, Math.PI / 2, 0]}>
                <mesh
                  name="Object_454"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_454.geometry}
                  material={materials.blocking_and_details}
                />
              </group>
              <group
                name="Cube061_225"
                position={[11.43, -1.345, -5.245]}
                rotation={[0, Math.PI / 2, 0]}>
                <mesh
                  name="Object_456"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_456.geometry}
                  material={materials.blocking_and_details}
                />
              </group>
              <group
                name="Cube062_226"
                position={[11.464, -0.097, -4.878]}
                rotation={[0, Math.PI / 2, 0]}>
                <mesh
                  name="Object_458"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_458.geometry}
                  material={materials.blocking_and_details}
                />
              </group>
              <group
                name="Cube063_227"
                position={[11.438, -1.105, -6.251]}
                rotation={[0, Math.PI / 2, 0]}>
                <mesh
                  name="Object_460"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_460.geometry}
                  material={materials.blocking_and_details}
                />
              </group>
              <group
                name="Cube064_228"
                position={[11.446, -1.399, -11.289]}
                rotation={[0, Math.PI / 2, 0]}>
                <mesh
                  name="Object_462"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_462.geometry}
                  material={materials.blocking_and_details}
                />
              </group>
              <group
                name="Cube065_229"
                position={[11.544, -0.635, -6.7]}
                rotation={[0, Math.PI / 2, 0]}>
                <mesh
                  name="Object_464"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_464.geometry}
                  material={materials.blocking_and_details}
                />
              </group>
              <group
                name="Cube066_230"
                position={[11.534, -0.99, -10.626]}
                rotation={[0, Math.PI / 2, 0]}>
                <mesh
                  name="Object_466"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_466.geometry}
                  material={materials.blocking_and_details}
                />
              </group>
              <group
                name="Cube067_231"
                position={[11.459, -0.097, -12.106]}
                rotation={[0, Math.PI / 2, 0]}>
                <mesh
                  name="Object_468"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_468.geometry}
                  material={materials.blocking_and_details}
                />
              </group>
              <group
                name="Cube068_232"
                position={[11.533, -0.723, -12.329]}
                rotation={[0, Math.PI / 2, 0]}>
                <mesh
                  name="Object_470"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_470.geometry}
                  material={materials.blocking_and_details}
                />
              </group>
              <group name="Cube069_233" position={[-1.689, -0.303, 0.446]}>
                <mesh
                  name="Object_472"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_472.geometry}
                  material={materials.blocking_and_details}
                />
              </group>
              <group name="1_flor+detail001_234" position={[11.295, -0.29, -10.499]}>
                <mesh
                  name="Object_474"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_474.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="flor+detail009_235" position={[11.295, -1.667, -9.453]}>
                <mesh
                  name="Object_476"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_476.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="flor+detail010_236" position={[11.291, -0.29, -0.015]}>
                <mesh
                  name="Object_478"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_478.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="flor+detail012_237" position={[11.295, -0.29, -9.016]}>
                <mesh
                  name="Object_480"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_480.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="1_flor+detail002_238" position={[11.295, -0.29, -3.503]}>
                <mesh
                  name="Object_482"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_482.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="1_flor+detail003_239" position={[11.295, -0.29, -1.498]}>
                <mesh
                  name="Object_484"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_484.geometry}
                  material={materials.other_details}
                />
              </group>
              <group
                name="1_flor+detail004_240"
                position={[7.501, -0.29, 0.291]}
                rotation={[0, -Math.PI / 2, 0]}>
                <mesh
                  name="Object_486"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_486.geometry}
                  material={materials.other_details}
                />
              </group>
              <group
                name="1_flor+detail005_241"
                position={[9.5, -0.115, 0.291]}
                rotation={[Math.PI, Math.PI / 2, 0]}>
                <mesh
                  name="Object_488"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_488.geometry}
                  material={materials.other_details}
                />
              </group>
              <group
                name="1_flor+detail006_242"
                position={[3.502, -0.29, 0.291]}
                rotation={[0, -Math.PI / 2, 0]}>
                <mesh
                  name="Object_490"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_490.geometry}
                  material={materials.other_details}
                />
              </group>
              <group
                name="flor+detail001_243"
                position={[2.014, -0.29, 0.291]}
                rotation={[0, -Math.PI / 2, 0]}>
                <mesh
                  name="Object_492"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_492.geometry}
                  material={materials.other_details}
                />
              </group>
              <group
                name="flor+detail002_244"
                position={[1.461, -1.667, 0.291]}
                rotation={[0, -Math.PI / 2, 0]}>
                <mesh
                  name="Object_494"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_494.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="Cube006_245" position={[1.092, 1.808, -9.995]}>
                <mesh
                  name="Object_496"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_496.geometry}
                  material={materials.toxic_and_glass}
                />
              </group>
              <group name="Cube007_246" position={[3.744, 1.808, -9.995]}>
                <mesh
                  name="Object_498"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_498.geometry}
                  material={materials.toxic_and_glass}
                />
              </group>
              <group
                name="Cube008_247"
                position={[1.007, 1.894, -8.669]}
                rotation={[0, Math.PI / 2, 0]}>
                <mesh
                  name="Object_500"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_500.geometry}
                  material={materials.toxic_and_glass}
                />
              </group>
              <group
                name="Cube009_248"
                position={[1.007, 1.894, -11.321]}
                rotation={[0, Math.PI / 2, 0]}>
                <mesh
                  name="Object_502"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_502.geometry}
                  material={materials.toxic_and_glass}
                />
              </group>
              <group name="s_door001_249" position={[-0.743, 4.538, -7.5]}>
                <mesh
                  name="Object_504"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_504.geometry}
                  material={materials.toxic_and_glass}
                />
                <mesh
                  name="Object_505"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_505.geometry}
                  material={materials.blocking_and_details}
                />
              </group>
              <group name="section_250" position={[-1.295, 1.539, -0.083]}>
                <mesh
                  name="Object_507"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_507.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="section001_251" position={[-1.295, 1.539, -1.083]}>
                <mesh
                  name="Object_509"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_509.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="section002_252" position={[-1.295, 1.539, -2.083]}>
                <mesh
                  name="Object_511"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_511.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="section003_253" position={[-1.295, 1.539, -3.083]}>
                <mesh
                  name="Object_513"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_513.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="section004_254" position={[-1.295, 1.539, -4.083]}>
                <mesh
                  name="Object_515"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_515.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="section005_255" position={[-1.295, 1.539, -5.083]}>
                <mesh
                  name="Object_517"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_517.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="section006_256" position={[-1.295, 1.539, -6.083]}>
                <mesh
                  name="Object_519"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_519.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="section007_257" position={[-1.295, 1.539, -7.083]}>
                <mesh
                  name="Object_521"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_521.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="section008_258" position={[-2.694, 1.539, -1.083]}>
                <mesh
                  name="Object_523"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_523.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="section009_259" position={[-2.694, 1.539, -2.083]}>
                <mesh
                  name="Object_525"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_525.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="section010_260" position={[-2.694, 1.539, -3.083]}>
                <mesh
                  name="Object_527"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_527.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="section011_261" position={[-2.694, 1.539, -4.083]}>
                <mesh
                  name="Object_529"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_529.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="section012_262" position={[-2.694, 1.539, -5.083]}>
                <mesh
                  name="Object_531"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_531.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="section013_263" position={[-2.694, 1.539, -6.083]}>
                <mesh
                  name="Object_533"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_533.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="section014_264" position={[-2.694, 1.539, -7.083]}>
                <mesh
                  name="Object_535"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_535.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="section015_265" position={[-2.694, 1.539, -8.083]}>
                <mesh
                  name="Object_537"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_537.geometry}
                  material={materials.other_details}
                />
              </group>
              <group
                name="lift_item_266"
                position={[7.687, 6.086, -7.643]}
                rotation={[0, 0, Math.PI / 2]}>
                <mesh
                  name="Object_539"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_539.geometry}
                  material={materials.other_details}
                />
                <mesh
                  name="Object_540"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_540.geometry}
                  material={materials.cable}
                />
              </group>
              <group
                name="lift_item001_267"
                position={[7.313, 0.085, -7.358]}
                rotation={[Math.PI, 0, -Math.PI / 2]}>
                <mesh
                  name="Object_542"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_542.geometry}
                  material={materials.other_details}
                />
                <mesh
                  name="Object_543"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_543.geometry}
                  material={materials.cable}
                />
              </group>
              <group
                name="Text_268"
                position={[-2.5, 9.685, -0.579]}
                rotation={[Math.PI / 2, 0, -Math.PI / 2]}>
                <mesh
                  name="Object_545"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_545.geometry}
                  material={materials.toxic_and_glass}
                />
              </group>
              <group
                name="Text001_269"
                position={[1.283, 9.685, -13.495]}
                rotation={[Math.PI / 2, 0, 0]}>
                <mesh
                  name="Object_547"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_547.geometry}
                  material={materials.toxic_and_glass}
                />
              </group>
              <group name="1_Cube030_270" position={[10.502, 5.663, -7.546]}>
                <mesh
                  name="Object_549"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_549.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="Cube027_271" position={[10.502, 4.541, -3.217]}>
                <mesh
                  name="Object_551"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_551.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="Cube029_272" position={[10.502, 4.541, -2.758]}>
                <mesh
                  name="Object_553"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_553.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="Cube031_273" position={[10.502, 5.663, -7.086]}>
                <mesh
                  name="Object_555"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_555.geometry}
                  material={materials.other_details}
                />
              </group>
              <group
                name="Cube032_274"
                position={[8.657, 4.541, -1.008]}
                rotation={[0, -Math.PI / 2, 0]}>
                <mesh
                  name="Object_557"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_557.geometry}
                  material={materials.other_details}
                />
              </group>
              <group
                name="Cube033_275"
                position={[8.197, 4.541, -1.008]}
                rotation={[0, -Math.PI / 2, 0]}>
                <mesh
                  name="Object_559"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_559.geometry}
                  material={materials.other_details}
                />
              </group>
              <group
                name="Cube034_276"
                position={[5.236, 3.422, -1.008]}
                rotation={[0, -Math.PI / 2, 0]}>
                <mesh
                  name="Object_561"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_561.geometry}
                  material={materials.other_details}
                />
              </group>
              <group
                name="Cube035_277"
                position={[4.776, 3.422, -1.008]}
                rotation={[0, -Math.PI / 2, 0]}>
                <mesh
                  name="Object_563"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_563.geometry}
                  material={materials.other_details}
                />
              </group>
              <group
                name="Cube036_278"
                position={[2.123, 3.422, -1.008]}
                rotation={[0, -Math.PI / 2, 0]}>
                <mesh
                  name="Object_565"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_565.geometry}
                  material={materials.other_details}
                />
              </group>
              <group
                name="Cube037_279"
                position={[1.663, 3.422, -1.008]}
                rotation={[0, -Math.PI / 2, 0]}>
                <mesh
                  name="Object_567"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_567.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="Cube021_284" position={[2.333, 2.371, -9.999]}>
                <mesh
                  name="Object_569"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_569.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="Cube038_285" position={[10.812, -0.13, -10.571]}>
                <mesh
                  name="Object_571"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_571.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="Cube042_286" position={[10.717, -0.402, -10.9]}>
                <mesh
                  name="Object_573"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_573.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="Cube043_287" position={[8.951, -0.647, -7.856]}>
                <mesh
                  name="Object_575"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_575.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="Cube044_288" position={[8.951, -0.647, -8.273]}>
                <mesh
                  name="Object_577"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_577.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="Cube045_289" position={[10.704, -0.255, -4.627]}>
                <mesh
                  name="Object_579"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_579.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="Cube046_290" position={[10.828, -0.05, -4.489]}>
                <mesh
                  name="Object_581"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_581.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="Cube048_291" position={[4.469, 0.011, -0.113]}>
                <mesh
                  name="Object_583"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_583.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="Cube049_292" position={[4.469, -0.202, -0.113]}>
                <mesh
                  name="Object_585"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_585.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="Cube050_293" position={[8.987, -0.238, -0.113]}>
                <mesh
                  name="Object_587"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_587.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="Cube070_294" position={[2.454, -1.375, -0.113]}>
                <mesh
                  name="Object_589"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_589.geometry}
                  material={materials.other_details}
                />
              </group>
              <group
                name="Cube071_295"
                position={[10.831, 0.041, -16.649]}
                rotation={[0, Math.PI / 2, 0]}>
                <mesh
                  name="Object_591"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_591.geometry}
                  material={materials.other_details}
                />
              </group>
              <group
                name="Cube072_296"
                position={[10.834, 0.125, -9.558]}
                rotation={[0, Math.PI / 2, 0]}>
                <mesh
                  name="Object_593"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_593.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="Cube101_297" position={[9.159, 7.85, -13.865]}>
                <mesh
                  name="Object_595"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_595.geometry}
                  material={materials.other_details}
                />
              </group>
              <group
                name="Cube102_298"
                position={[11.057, 2.61, -12.998]}
                rotation={[Math.PI / 2, 0, -Math.PI / 2]}>
                <mesh
                  name="Object_597"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_597.geometry}
                  material={materials.other_details}
                />
              </group>
              <group
                name="Cube103_299"
                position={[11.057, 1.845, -12.998]}
                rotation={[Math.PI / 2, 0, -Math.PI / 2]}>
                <mesh
                  name="Object_599"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_599.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="Cube105_300" position={[-2.106, 7.842, 0.045]}>
                <mesh
                  name="Object_601"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_601.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="Cube107_301" position={[1.743, 7.813, -11.207]}>
                <mesh
                  name="Object_603"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_603.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="Cube108_302" position={[5.721, 6.64, -11.647]}>
                <mesh
                  name="Object_605"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_605.geometry}
                  material={materials.other_details}
                />
              </group>
              <group
                name="Cube109_303"
                position={[-0.488, 6.64, -11.18]}
                rotation={[0, Math.PI / 2, 0]}>
                <mesh
                  name="Object_607"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_607.geometry}
                  material={materials.other_details}
                />
              </group>
              <group
                name="Cube110_304"
                position={[-0.045, 8.018, -1.64]}
                rotation={[0, Math.PI / 2, 0]}>
                <mesh
                  name="Object_609"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_609.geometry}
                  material={materials.other_details}
                />
              </group>
              <group
                name="Cube111_305"
                position={[-0.045, 7.706, -1.237]}
                rotation={[0, Math.PI / 2, 0]}>
                <mesh
                  name="Object_611"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_611.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="Cube047_306" position={[8.401, -0.289, -0.113]}>
                <mesh
                  name="Object_613"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_613.geometry}
                  material={materials.other_details}
                />
              </group>
              <group
                name="Cube123_307"
                position={[5.476, 3.646, -3.986]}
                rotation={[0, Math.PI / 2, 0]}>
                <mesh
                  name="Object_615"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_615.geometry}
                  material={materials.other_details}
                />
              </group>
              <group
                name="Cube030_308"
                position={[3.523, 3.646, -3.986]}
                rotation={[0, Math.PI / 2, 0]}>
                <mesh
                  name="Object_617"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_617.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="Cube121_309" position={[4.5, 3.634, -3.981]}>
                <mesh
                  name="Object_619"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_619.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="Cube122_310" position={[4.5, 3.225, -3.941]}>
                <mesh
                  name="Object_621"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_621.geometry}
                  material={materials.other_details}
                />
              </group>
              <group
                name="Cylinder011_311"
                position={[-0.857, 1.438, -1.011]}
                rotation={[0, 0, -Math.PI / 2]}>
                <mesh
                  name="Object_623"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_623.geometry}
                  material={materials.other_details}
                />
              </group>
              <group
                name="Cylinder012_312"
                position={[-2.256, 1.438, -1.011]}
                rotation={[0, 0, -Math.PI / 2]}>
                <mesh
                  name="Object_625"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_625.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="Cylinder013_313" position={[-1.296, 3.413, -3.446]}>
                <mesh
                  name="Object_627"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_627.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="Cylinder014_314" position={[-1.295, 3.487, -3.443]}>
                <mesh
                  name="Object_629"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_629.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="1_st_315" position={[-1.361, 1.533, 0.031]}>
                <mesh
                  name="Object_631"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_631.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="2_st_316" position={[-1.361, 1.533, 0.031]}>
                <mesh
                  name="Object_633"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_633.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="3_st_317" position={[-1.361, 1.533, -4.369]} scale={[1, 0.1, 1]}>
                <mesh
                  name="Object_635"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_635.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="Cube116_318" position={[-0.795, 2.073, -4.495]}>
                <mesh
                  name="Object_637"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_637.geometry}
                  material={materials.blocking_and_details}
                />
              </group>
              <group name="Cube117_319" position={[-2.194, 2.073, -4.495]}>
                <mesh
                  name="Object_639"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_639.geometry}
                  material={materials.blocking_and_details}
                />
              </group>
              <group
                name="Cube118_320"
                position={[-1.795, 2.073, -2.495]}
                rotation={[-Math.PI, 0, -Math.PI]}>
                <mesh
                  name="Object_641"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_641.geometry}
                  material={materials.blocking_and_details}
                />
              </group>
              <group
                name="Cube119_321"
                position={[-3.194, 2.073, -2.495]}
                rotation={[-Math.PI, 0, -Math.PI]}>
                <mesh
                  name="Object_643"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_643.geometry}
                  material={materials.blocking_and_details}
                />
              </group>
              <group name="Cube024_324" position={[10.202, 5.723, -11.495]}>
                <mesh
                  name="Object_645"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_645.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="Cube026_325" position={[10.814, 5.723, -11.495]}>
                <mesh
                  name="Object_647"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_647.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="b_w_326" position={[4.016, 3.456, -14.469]} scale={0.864}>
                <mesh
                  name="Object_649"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_649.geometry}
                  material={materials.robo}
                />
              </group>
              <group name="elevator_327" position={[4.019, 3.503, -13.523]} scale={0.864}>
                <mesh
                  name="Object_651"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_651.geometry}
                  material={materials.robo}
                />
              </group>
              <group name="eye_328" position={[4.019, 4.581, -13.769]} scale={0.864}>
                <mesh
                  name="Object_653"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_653.geometry}
                  material={materials.robo}
                />
              </group>
              <group name="f_w_329" position={[4.016, 3.446, -13.89]} scale={0.864}>
                <mesh
                  name="Object_655"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_655.geometry}
                  material={materials.robo}
                />
              </group>
              <group
                name="robo_base_330"
                position={[4.019, 3.814, -14.253]}
                rotation={[0.017, 0, 0]}
                scale={0.864}>
                <mesh
                  name="Object_657"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_657.geometry}
                  material={materials.robo}
                />
              </group>
              <group name="Cube020_331" position={[4.002, 4.015, -13.207]} rotation={[0.017, 0, 0]}>
                <mesh
                  name="Object_659"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_659.geometry}
                  material={materials.other_details}
                />
              </group>
              <group
                name="b_w001_332"
                position={[6.726, 0.453, -0.976]}
                rotation={[Math.PI / 2, 1.571, 0]}
                scale={0.864}>
                <mesh
                  name="Object_661"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_661.geometry}
                  material={materials.robo}
                />
              </group>
              <group
                name="elevator001_333"
                position={[7.671, 0.555, -0.98]}
                rotation={[0, Math.PI / 2, 0]}
                scale={0.864}>
                <mesh
                  name="Object_663"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_663.geometry}
                  material={materials.robo}
                />
              </group>
              <group
                name="eye001_334"
                position={[7.406, 1.303, -0.98]}
                rotation={[0, Math.PI / 2, 0]}
                scale={0.864}>
                <mesh
                  name="Object_665"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_665.geometry}
                  material={materials.robo}
                />
              </group>
              <group
                name="f_w001_335"
                position={[7.304, 0.453, -0.976]}
                rotation={[Math.PI / 2, 1.571, 0]}
                scale={0.864}>
                <mesh
                  name="Object_667"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_667.geometry}
                  material={materials.robo}
                />
              </group>
              <group name="robo_base001_336" position={[6.935, 0.814, -0.98]} scale={0.864}>
                <mesh
                  name="Object_669"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_669.geometry}
                  material={materials.robo}
                />
              </group>
              <group name="Cube003_337" position={[2.529, 3.038, -4.509]}>
                <mesh
                  name="Object_671"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_671.geometry}
                  material={materials.blocking_and_details}
                />
              </group>
              <group name="Cube004_338" position={[7.525, 6.038, -4.509]}>
                <mesh
                  name="Object_673"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_673.geometry}
                  material={materials.blocking_and_details}
                />
              </group>
              <group name="Cylinder004_339" position={[4.505, -0.416, -2.95]}>
                <mesh
                  name="Object_675"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_675.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="Cylinder008_340" position={[4.505, -0.416, -2.026]}>
                <mesh
                  name="Object_677"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_677.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="Cube073_341" position={[10.006, 0.813, -10]}>
                <mesh
                  name="Object_679"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_679.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="Cube074_342" position={[11.006, 0.813, -10]}>
                <mesh
                  name="Object_681"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_681.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="Cube075_343" position={[11.006, 1.813, -10]}>
                <mesh
                  name="Object_683"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_683.geometry}
                  material={materials.other_details}
                />
              </group>
              <group
                name="Sphere001_344"
                position={[8.995, 0.813, -5.001]}
                rotation={[-Math.PI / 2, 0, 2.356]}>
                <mesh
                  name="Object_685"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_685.geometry}
                  material={materials.other_details}
                />
              </group>
              <group
                name="Sphere003_345"
                position={[6.995, 0.813, -11.001]}
                rotation={[-Math.PI / 2, 0, 2.356]}>
                <mesh
                  name="Object_687"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_687.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="Cube079_346" position={[8.006, 1.813, -11]}>
                <mesh
                  name="Object_689"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_689.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="Cube080_347" position={[0.006, 0.813, 0]}>
                <mesh
                  name="Object_691"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_691.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="Cube083_348" position={[0.006, 0.813, -7]}>
                <mesh
                  name="Object_693"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_693.geometry}
                  material={materials.other_details}
                />
              </group>
              <group
                name="Sphere004_349"
                position={[0.995, 0.813, -1.001]}
                rotation={[-Math.PI / 2, 0, 2.356]}>
                <mesh
                  name="Object_695"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_695.geometry}
                  material={materials.other_details}
                />
              </group>
              <group
                name="Cube084_350"
                position={[0.006, 0.813, -3]}
                rotation={[0, Math.PI / 2, 0]}>
                <mesh
                  name="Object_697"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_697.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="Cube085_351" position={[11.006, 6.813, -11]}>
                <mesh
                  name="Object_699"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_699.geometry}
                  material={materials.other_details}
                />
              </group>
              <group
                name="Sphere005_352"
                position={[9.995, 6.813, -10.001]}
                rotation={[-Math.PI / 2, 0, 2.356]}>
                <mesh
                  name="Object_701"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_701.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="Cube088_353" position={[4.006, 0.813, -10]}>
                <mesh
                  name="Object_703"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_703.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="Cube089_354" position={[9.006, 0.813, -4]}>
                <mesh
                  name="Object_705"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_705.geometry}
                  material={materials.other_details}
                />
              </group>
              <group
                name="Sphere006_355"
                position={[4.995, 0.813, -6.001]}
                rotation={[-Math.PI / 2, 0, 2.356]}>
                <mesh
                  name="Object_707"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_707.geometry}
                  material={materials.other_details}
                />
              </group>
              <group
                name="mini_toxic_356"
                position={[5.349, 0.318, -10.327]}
                rotation={[-Math.PI, -0.365, -Math.PI]}>
                <mesh
                  name="Object_709"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_709.geometry}
                  material={materials.toxic_and_glass}
                />
              </group>
              <group name="big_toxic_357" position={[1.015, 1.808, -9.995]}>
                <mesh
                  name="Object_711"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_711.geometry}
                  material={materials.toxic_and_glass}
                />
              </group>
              <group
                name="Cylinder015_358"
                position={[-0.537, 7.86, -7.016]}
                rotation={[0, 0, -Math.PI / 2]}>
                <mesh
                  name="Object_713"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_713.geometry}
                  material={materials.other_details}
                />
              </group>
              <group
                name="Cylinder016_359"
                position={[-0.537, 7.86, -8.396]}
                rotation={[0, 0, -Math.PI / 2]}>
                <mesh
                  name="Object_715"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_715.geometry}
                  material={materials.other_details}
                />
              </group>
              <group
                name="Cylinder017_360"
                position={[2.34, 6.742, -11.557]}
                rotation={[Math.PI / 2, -Math.PI / 2, 0]}>
                <mesh
                  name="Object_717"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_717.geometry}
                  material={materials.other_details}
                />
              </group>
              <group
                name="Cylinder019_361"
                position={[-0.69, 4.087, -0.045]}
                rotation={[0, 0, -Math.PI / 2]}>
                <mesh
                  name="Object_719"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_719.geometry}
                  material={materials.other_details}
                />
              </group>
              <group
                name="Cylinder020_362"
                position={[-0.69, 4.087, -0.766]}
                rotation={[0, 0, -Math.PI / 2]}>
                <mesh
                  name="Object_721"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_721.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="Cylinder001_363" position={[-0.537, 7.86, -7.016]}>
                <mesh
                  name="Object_723"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_723.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="Cylinder002_364" position={[2.34, 6.742, -11.557]}>
                <mesh
                  name="Object_725"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_725.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="Cylinder005_365" position={[-0.537, 7.86, -8.396]}>
                <mesh
                  name="Object_727"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_727.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="Cylinder006_366" position={[-0.69, 4.087, -0.766]}>
                <mesh
                  name="Object_729"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_729.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="Cylinder007_367" position={[-0.69, 4.087, -0.045]}>
                <mesh
                  name="Object_731"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_731.geometry}
                  material={materials.other_details}
                />
              </group>
              <group name="Cube091_368" position={[-1.115, 6.486, -1.597]}>
                <mesh
                  name="Object_733"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_733.geometry}
                  material={materials.blocking_and_details}
                />
              </group>
              <group name="fence016_369" position={[2.6, 7.784, -1.699]}>
                <mesh
                  name="Object_735"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_735.geometry}
                  material={materials.blocking_and_details}
                />
              </group>
              <group
                name="Cube092_370"
                position={[-0.53, 6.997, -3.639]}
                rotation={[0, Math.PI / 2, 0]}>
                <mesh
                  name="Object_737"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_737.geometry}
                  material={materials.blocking_and_details}
                />
              </group>
              <group
                name="Cube093_371"
                position={[-0.666, 5.178, -4.413]}
                rotation={[0, Math.PI / 2, 0]}>
                <mesh
                  name="Object_739"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_739.geometry}
                  material={materials.blocking_and_details}
                />
              </group>
              <group
                name="Cube094_372"
                position={[-0.552, 7.12, -7.022]}
                rotation={[0, Math.PI / 2, 0]}>
                <mesh
                  name="Object_741"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_741.geometry}
                  material={materials.blocking_and_details}
                />
              </group>
              <group name="Cube095_373" position={[1.118, 6.348, -11.557]}>
                <mesh
                  name="Object_743"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_743.geometry}
                  material={materials.blocking_and_details}
                />
              </group>
              <group name="Cube096_374" position={[6.783, 6.348, -11.324]}>
                <mesh
                  name="Object_745"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_745.geometry}
                  material={materials.blocking_and_details}
                />
              </group>
              <group
                name="Cube097_375"
                position={[8.892, 3.756, -11.554]}
                rotation={[0, 0, Math.PI / 2]}>
                <mesh
                  name="Object_747"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_747.geometry}
                  material={materials.blocking_and_details}
                />
              </group>
              <group
                name="Cube098_376"
                position={[9.167, 6.637, -11.456]}
                rotation={[0, 0, Math.PI / 2]}>
                <mesh
                  name="Object_749"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_749.geometry}
                  material={materials.blocking_and_details}
                />
              </group>
              <group
                name="Cube099_377"
                position={[-0.188, 8.463, -12.12]}
                rotation={[-Math.PI / 2, 0, 0]}>
                <mesh
                  name="Object_751"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_751.geometry}
                  material={materials.blocking_and_details}
                />
              </group>
              <group name="Cube100_378" position={[0.475, 4.71, -10.522]}>
                <mesh
                  name="Object_753"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_753.geometry}
                  material={materials.blocking_and_details}
                />
              </group>
              <group name="Cube106_379" position={[-0.373, 6.62, -10.936]}>
                <mesh
                  name="Object_755"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_755.geometry}
                  material={materials.blocking_and_details}
                />
              </group>
              <group
                name="Cube112_380"
                position={[8.231, 5.122, -11.379]}
                rotation={[0, 0, Math.PI / 2]}>
                <mesh
                  name="Object_757"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_757.geometry}
                  material={materials.blocking_and_details}
                />
              </group>
              <group
                name="Cube113_381"
                position={[-0.512, 5.961, -5.255]}
                rotation={[Math.PI / 2, Math.PI / 2, 0]}>
                <mesh
                  name="Object_759"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_759.geometry}
                  material={materials.blocking_and_details}
                />
              </group>
              <group
                name="Cube114_382"
                position={[-0.536, 6.335, -7.612]}
                rotation={[Math.PI / 2, Math.PI / 2, 0]}>
                <mesh
                  name="Object_761"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_761.geometry}
                  material={materials.blocking_and_details}
                />
              </group>
              <group
                name="Cube115_383"
                position={[6.272, 8.426, -12.037]}
                rotation={[-Math.PI / 2, 0, 0]}>
                <mesh
                  name="Object_763"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_763.geometry}
                  material={materials.blocking_and_details}
                />
              </group>
            </group>
          </group>
        </group>
      </group>
    </group>
  )
}

useGLTF.preload('/model/geometry_panic__factory/scene.gltf')
