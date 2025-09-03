import { OrbitControls } from '@react-three/drei'
import { Perf } from 'r3f-perf'
import { Model } from './Wednesday.jsx'

export default function Experience()
{
    return <>

        <Perf position="top-left" />

        <OrbitControls makeDefault />

        <directionalLight castShadow position={ [ -0.5, 6, 2.5 ] } intensity={ 7.5 } shadow-normalBias={ 0.04 } />
        <ambientLight intensity={ 3.5 } />
        <directionalLight
        position={[0, 4, 0.2]}
        intensity={2}
      />
        <mesh receiveShadow position-y={ - 1 } rotation-x={ - Math.PI * 0.5 } scale={ 10 }>
            <planeGeometry />
            <meshStandardMaterial color="#531515" />
        </mesh>

        
        <Model/>
        

    </>
}