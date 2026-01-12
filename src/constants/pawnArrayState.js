import { UISTATE } from "../uiState";

export const pawnArrayState = {
    PAWN_ARRAY: null
};

export function reset() { // triggered by UISTATE.RESET in event listener in uiState.js

    // perhaps the start game function or something?

    UISTATE.GAME_STARTED = false;
    UISTATE.DAY = 0;

    if (pawnArrayState.PAWN_ARRAY !== null){
        const pawnArray = pawnArrayState.PAWN_ARRAY.flat();
        for (let index = 0; index < pawnArray.length; index++) {
            let pawn = pawnArray[index];
            if (pawn){
                pawn.mesh.dispose();
                // still showing up in console why?
                // console.log(pawn);
            }
        }
    }

    // not resetting properly

    const endSimulationText = document.getElementById('simulation-ended');
    endSimulationText.style.display = 'none';

    pawnArrayState.PAWN_ARRAY = null
}