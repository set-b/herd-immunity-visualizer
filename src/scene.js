import { Scene, Vector3, ArcRotateCamera, HemisphericLight, Color3, HighlightLayer } from "@babylonjs/core";
import { initUIListeners, UISTATE } from "./uiState";
import { executeTurn } from "./turnLogic";
import { pawnArrayState } from "./constants/pawnArrayState";

export async function createScene(engine, canvas, audioManager){

    const scene = new Scene(engine);

    const camera = new ArcRotateCamera(
        "camera",
        0,
        Math.PI / 4,
        30,
        new Vector3(0,0,0),
        scene
    );

    camera.attachControl(canvas, true);

    const light = new HemisphericLight(
        "light",
        new Vector3(0,1,0),
        scene
    );

    light.intensity = 1;
    light.specular = new Color3(0.3,0.3,0.3);

    const highlightLayer = new HighlightLayer("highlightLayer", scene);

    initUIListeners(scene, highlightLayer);
    
    // where to get pawnArray?
    scene.onBeforeRenderObservable.add(() => {

        const exposed_counter = parseInt(document.getElementById('exposed-count').textContent);
        const symptomatic_counter = parseInt(document.getElementById('symptomatic-count').textContent);

        if (UISTATE.PAUSE || pawnArrayState.PAWN_ARRAY === null) return;

        if (pawnArrayState.PAWN_ARRAY !== null && UISTATE.LAST_TURN_TIME === 0) {
            UISTATE.LAST_TURN_TIME = performance.now();
        }

        const now = performance.now();
        const timeDelay = 5000 / UISTATE.SPEED;
        let pandemicUnderway = (exposed_counter > 0 || 
            symptomatic_counter > 0) && UISTATE.DAY > 0;

        if (now - UISTATE.LAST_TURN_TIME > timeDelay) {
            if (pandemicUnderway) {
            executeTurn(pawnArrayState.PAWN_ARRAY);
            UISTATE.LAST_TURN_TIME = now;
        } else if (UISTATE.GAME_STARTED) {
                document.getElementById('simulation-ended').style.display = 'block';
                UISTATE.PAUSE = true;
            }
        }
    });

    return scene;
}

