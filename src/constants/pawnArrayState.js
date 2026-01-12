import { UISTATE } from "../uiState";

export const pawnArrayState = {
    PAWN_ARRAY: null
};

// remove this from this file
export function reset() { // triggered by UISTATE.RESET in event listener in uiState.js

    if (pawnArrayState.PAWN_ARRAY){
        const pawnArray = pawnArrayState.PAWN_ARRAY.flat();
        for (let index = 0; index < pawnArray.length; index++) {
            let pawn = pawnArray[index];
            if (pawn){
                pawn.mesh.dispose();
            }
        }
    }

    // not resetting properly

    const endSimulationText = document.getElementById('simulation-ended');
    endSimulationText.style.display = 'none';

    pawnArrayState.PAWN_ARRAY = null
    UISTATE.GAME_STARTED = false;
    UISTATE.DAY = 0;
}