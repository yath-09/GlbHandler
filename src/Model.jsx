import React, { useRef, useEffect } from 'react';
import { useGLTF, useAnimations } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function Model({ url, isPlaying, currentTime, setCurrentTime, setDuration }) {
    const group = useRef();
    const { scene, animations } = useGLTF(url);
    const { actions, names } = useAnimations(animations, group);

    useEffect(() => {
        if (names.length > 0) {
            const action = actions[names[0]];
            setDuration(animations[0].duration);
            action.clampWhenFinished = true;
            action.loop = THREE.LoopOnce;
            action.play(); 
            action.paused = true; // Start in a paused state
        }
    }, [animations, names, actions, setDuration]);

    useEffect(() => {
        if (names.length > 0) {
            const action = actions[names[0]];
            if (isPlaying) {
                action.paused = false;
                action.play();
            } else {
                action.paused = true; // This freezes the mixer clock
            }
        }
    }, [isPlaying, names, actions]);

    useEffect(() => {
        if (names.length > 0 && !isPlaying) {
            const action = actions[names[0]];
            action.time = currentTime;
            action.getMixer().update(0); 
        }
    }, [currentTime, isPlaying, names, actions]);

    useFrame((state, delta) => {
        if (isPlaying && names.length > 0) {
            const action = actions[names[0]];
            
            setCurrentTime(action.time);

            if (action.time >= animations[0].duration - 0.01) {
                action.paused = true;
            }
        }
    });

    return (
        <group ref={group} dispose={null}>
            <primitive object={scene} />
        </group>
    );
}