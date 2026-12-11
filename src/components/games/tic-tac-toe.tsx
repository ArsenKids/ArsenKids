"use client"
import { BASE_ARR} from "@/lib/constants/games";
import { AUDIO } from "@/lib/constants/maps";
import { INITIAL_TIC_TAC_TOE_STATE } from "@/lib/constants/states";
import { TIC_TAC_TOE_DIFFICULTIES } from "@/lib/constants/games";
import { getRandomMove, getMediumMove, getBestMove, checkWinner, isDraw, playTicTacToeSound, preloadTicTacToeSounds } from "@/lib/helpers/tic-tac-toe.game";
import { TicTacToeState, TicTacToeMode, TicTacToePlayer} from "@/lib/types/games";
import { ITicTacToeState } from "@/lib/types/states";
import { absoluteURL, cn, playSound, preloadAudio } from "@/lib/utils";
import Link from "next/link"
import { useState, useEffect, useCallback } from "react";
import { Button } from "../ui/button";
import { SquareXO } from "../ui/game";
import { Menu, RotateCcw, Share2 } from "lucide-react";
import GameWrapper from "../game-wrapper";
import { Trans, useTranslation } from "react-i18next";
import { TicTacToeDifficulties } from "@/lib/types/enums";

export default function GameXO(){
     const [board,setBoard] = useState(BASE_ARR);
     const [player,setPlayer] = useState<TicTacToePlayer>("X");
     const [isStarted, setIsStarted] = useState(false);
     const [gameState, setGameState] = useState(INITIAL_TIC_TAC_TOE_STATE);
     const {t: validationMsg} = useTranslation("validation");
     const {t} = useTranslation("games",{
          keyPrefix: "tic-tac-toe"
     });
     const {t: buttonText} = useTranslation(undefined,{
          keyPrefix: "buttons"
     });
     const {t: diffTxt} = useTranslation(undefined,{
          keyPrefix: "difficulties"
     });
     const handleSquareClick = (index: number) =>{
          if(board[index]!=="" || gameState.state!==TicTacToeState.Ongoing) return;
          setBoard(prev=>prev.map((value,i)=>(i===index ? player : value)));
          setPlayer(prev=>prev==="X" ? "O" : "X");
     }
     const pcMove = useCallback(() => {
          const move = gameState.difficulty==="easy" ? getRandomMove(board) : gameState.difficulty==="medium" ? getMediumMove(board) : getBestMove(board,player);
          setBoard(prev=>prev.map((val,i)=>i===move ? "O" : val));
          setPlayer(prev=>prev==="O" ? "X" : "O")
     },[board,player,gameState.difficulty])
     const resetGameState = (overrides: Partial<ITicTacToeState> = {}) => {
          setBoard(BASE_ARR)
          setGameState(prev=>({
               ...prev,
               ...overrides
          }))
     }
     const startGame = (mode: TicTacToeMode) => {
          setIsStarted(true);
          setGameState(prev=>({
               ...prev,
               mode,
               boardDisabled: false
          }))
     }
     const restart = () => {
          if(gameState.state!==TicTacToeState.Draw) setPlayer("X")
          resetGameState({
               winner: "",
               state: TicTacToeState.Ongoing,
               pattern: [],
               boardDisabled: false
          })
     }
     const goBackToMenu = () => {
          resetGameState(INITIAL_TIC_TAC_TOE_STATE);
          setIsStarted(false);
     }
     const startGameInDifficulty = (difficulty: TicTacToeDifficulties) => resetGameState({difficulty})
     useEffect(()=>{
          let winningPattern: number[] = [];
          if(checkWinner(board,pattern=>winningPattern=pattern)) {
               setGameState(prev=>({
                    ...prev,
                    boardDisabled: true,
                    pattern: winningPattern
               }))
               setTimeout(()=>{
                    setGameState(prev=>({
                         ...prev,
                         winner: player==="X" ? "O" : "X",
                         state: TicTacToeState.Win,
                    }))
                    if(gameState.mode==="2-players"){
                         playSound(AUDIO.sparkle,validationMsg("soundError"))
                    } else {
                         playSound(player==="O" ? AUDIO.correct : AUDIO.wrong,validationMsg("soundError"))
                    }
               },800)
          }
          if(isDraw(board,winningPattern)){
               setGameState(prev=>({
                    ...prev,
                    boardDisabled: true,
               }))
               setTimeout(()=>{
                    setGameState(prev=>({
                         ...prev,
                         state: TicTacToeState.Draw,
                    }))
                    playSound(AUDIO.wrong,validationMsg("soundError"))
               },800)
          }
     },[board,player,gameState.mode,validationMsg])
     useEffect(()=>{
          if(gameState.mode==="player-vs-pc" && player!=="X" && gameState.state===TicTacToeState.Ongoing && !gameState.boardDisabled){
               const timer = setTimeout(pcMove,500);
               return () => clearTimeout(timer)
          }
     },[gameState, pcMove, player])
     useEffect(() => {
          preloadAudio(AUDIO,"correct","wrong","sparkle");
          preloadTicTacToeSounds();
     }, []);
     useEffect(()=>{
          if(
               isStarted && 
               (gameState.mode==="2-players" || gameState.difficulty!=="") && 
               gameState.state===TicTacToeState.Ongoing &&
               board.some(val=>val!=="")
          )
               playTicTacToeSound(player==="X" ? "O" : "X",validationMsg("soundError"))
     },[isStarted,gameState.mode,gameState.difficulty,gameState.state,player,validationMsg, board])
     const {state,pattern,winner,mode,difficulty,boardDisabled} = gameState
     const stateTxt = state===TicTacToeState.Draw ? t("draw"): winner==="X" ? t("xWinner") : t("oWinner")
     return (
          <div className="w-full h-screen flex justify-center items-center relative flex-col bg-rainbow-blue z-20 p-4 md:p-5">
               <GameWrapper className="mb-3">
                    <h1 className="text-[36.5px] relative drop-shadow-[0_1.2px_1.2px_rgba(0,0,0,0.8)] font-bold">
                         <Trans
                              ns="games"
                              i18nKey="tic-tac-toe.gameTitle"
                              components={{
                                   blue: <span className="text-[#0da2b3]"/>,
                                   red: <span className="text-[#FF5645]"/>,
                              }}
                         />
                    </h1>
                    {isStarted && (
                         <div className="flex justify-between items-center gap-4 text-center w-full">
                              {(mode==="2-players" || difficulty!=="") ? (
                                   <>
                                        <div className="space-y-0.5">
                                             <h2 className="text-lg md:text-[21px]">{t("upNext",{player})}</h2>
                                             {difficulty && (
                                                  <h2 className="text-base">{t("difficulty",{difficulty: diffTxt(difficulty)})}</h2>
                                             )}
                                        </div>
                                        <div className="flex flex-wrap justify-center items-center gap-2">
                                             <Button variant="outline" className="flex-1" title={buttonText("share")} shareUrl={absoluteURL("/games/tic-tac-toe")} size="iconMd">
                                                  <Share2 className="size-6"/>
                                             </Button>
                                             <Button variant="outline" className="flex-1" title={buttonText("backToMenu")} onClick={goBackToMenu} size="iconMd">
                                                  <Menu className="size-6"/>
                                             </Button>
                                        </div>
                                   </>
                              ) : (
                                   <p className="font-heading text-lg">{diffTxt("title")}</p>
                              )}
                         </div>
                    )}
               </GameWrapper>
               {isStarted ? (
                    (mode==="2-players" || difficulty!=="") ? (
                         <>
                              <div className={cn(
                                   "rounded-lg grid",
                                   "grid-cols-(--tic-tac-toe-grid-xs) grid-rows-(--tic-tac-toe-grid-xs)",
                                   "sm:grid-cols-(--tic-tac-toe-grid-sm) sm:grid-rows-(--tic-tac-toe-grid-sm)",
                                   "md:grid-cols-(--tic-tac-toe-grid) md:grid-rows-(--tic-tac-toe-grid)"
                              )}>
                                   {board.map((val,i)=>(
                                        <SquareXO
                                             key={i}
                                             val={board[i]}
                                             handleSquareClick={()=>handleSquareClick(i)} 
                                             disabled={
                                                  state!==TicTacToeState.Ongoing ||
                                                  val!=="" ||
                                                  (mode==="player-vs-pc" && player!=="X") ||
                                                  boardDisabled
                                             }
                                             isPatternEqual={pattern.includes(i)}
                                        />)
                                   )}
                              </div>
                              {state!==TicTacToeState.Ongoing && (
                                   <div className="absolute top-0 left-0 w-full h-screen flex justify-center items-center flex-col bg-linear-to-tl from-rainbow-blue/80 to-rainbow-green/80">
                                        <div className="p-2.5 max-w-sm space-y-2">
                                             <h2 className={cn("py-2 rounded-md shadow-md px-4 text-[40px] text-black font-bold relative text-center",state===TicTacToeState.Draw ? "bg-white": winner==="X" ? "bg-[#1dc5d8]" : "bg-[#ff6759]")}>{stateTxt}</h2>
                                             <div className="flex flex-col gap-2">
                                                  <div className="flex justify-center items-center flex-wrap gap-2">
                                                       <Button className="flex-1 shadow-md" variant="primary" onClick={restart} title={buttonText("restart")}><RotateCcw className="size-6"/></Button>
                                                       <Button className="flex-1 shadow-md" variant="primary" onClick={goBackToMenu} title={buttonText("backToMenu")}><Menu className="size-6"/></Button>
                                                  </div>
                                                  <Button variant="primary" className="shadow-md" asChild>
                                                       <Link href="/games">{buttonText("goBack")}</Link>
                                                  </Button>
                                             </div>
                                        </div>
                                   </div>
                              )}
                         </>
                    ) : (
                         <div className="flex justify-center items-center flex-col gap-2.5">
                              {TIC_TAC_TOE_DIFFICULTIES.map((val,i)=>(
                                   <Button variant="primary" onClick={()=>startGameInDifficulty(val)} key={i} className="w-full">{diffTxt(val)}</Button>
                              ))}
                              <Button variant="primary" onClick={goBackToMenu} className="w-full">{buttonText("backToMenu")}</Button>
                         </div>
                    )
               ) : (
                    <div className="flex justify-center items-center flex-col gap-2.5">
                         <Button variant="primary"onClick={()=>startGame("player-vs-pc")} className="w-full">{t("1Player")}</Button>
                         <Button variant="primary" onClick={()=>startGame("2-players")} className="w-full">{t("2Players")}</Button>
                    </div>
               )}
          </div>
     )
}