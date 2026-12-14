import {useState} from "react";
import "./Fourinarow.css"
import UndoTimer from "./UndoTimer.jsx";


function Forinarow() {

    const createBoard=()=>{
        const tempBoard=[];
        for (let i = 0; i < 6; i++) {
            const row =[]
            for (let j = 0; j < 7; j++) {
                row.push({value:"",color:"white",isWinning:false})
            }
            tempBoard.push(row)
        }
        return tempBoard
    };


    const[board,setBoard] = useState(createBoard);
    const[player,setPlayer] = useState("Red");
    const [winner,setWinner] = useState(null);
    const [lastMove , setLastMove] = useState(null);
    const [redScore,setRedScore] = useState(0);
    const [blueScore, setBlueScore]= useState(0);
    const availableColors = ["red","blue","yellow","gray","purple","orange", "black"];
    const [player1Color, setPlayer1Color] = useState("red");
    const [player2Color, setPlayer2Color] = useState("blue");
    const [gameStarted, setGameStarted] = useState(false);

    const handelClick =(colIndex)=> {
        // מונעים לחיצה אם יש כבר מנצח או אם הטיימר של ה-Undo עדיין רץ
        if (winner !== null || lastMove !== null) {
            return
        }


        let availableRow = -1; //ערך התחלתי מינוס 1 משום שמספר השורה הכי עליונה היא 0,משתנה זה הוא מספר השורה הפנויה שנמצא להניח את האסימון
        for (let i = board.length - 1; i >= 0; i--) { //הלולאה שסורקת את העמודה מלמטה למעלה
            if (board[i][colIndex].value === "") {  // בתוך כל סיבוב, אנחנו בודקים משבצת ספציפית
                availableRow = i;
                break;
            }
        }
        if (availableRow === -1) {
            return;
        }


        const newBoard = [...board];
        newBoard[availableRow][colIndex].value = player;
        newBoard[availableRow][colIndex].color = player === "Red" ? player1Color : player2Color;

// אם יש ניצחון מכריזים מיד; אחרת שומרים את המהלך ומפעילים את הטיימר (בלי להחליף תור עדיין)
        if (checkWinner()) {
            setWinner(player);
            updateScore(newBoard);
        }else if(isFull()){
            updateScore(newBoard);
        } else {
            setLastMove({row: availableRow, col: colIndex});
        }
        setBoard(newBoard)
    };




        const handleTimeout = () => {
            setLastMove(null);
            setPlayer(player === "Red" ? "Blue" : "Red");
        };

        const handleUndo = () => {
            if (!lastMove) return;
            const newBoard = [...board];
            newBoard[lastMove.row][lastMove.col].value = "";
            newBoard[lastMove.row][lastMove.col].color = "white";
            setBoard(newBoard);
            setLastMove(null);
        };


    const checkWinner=()=>{
        //row-בדיקת שורה
     for (let i= 0;  i<board.length; i++){
         for (let j=0; j<board[i].length-3; j++){
             if (board[i][j].value !=="" && board[i][j+1].value===board[i][j].value && board[i][j+2].value===board[i][j].value && board[i][j+3].value===board[i][j].value){
                 const newBoard = [...board];
                 newBoard[i][j].isWinning = true;
                 newBoard[i][j+1].isWinning = true;
                 newBoard[i][j+2].isWinning = true;
                 newBoard[i][j+3].isWinning = true;
                 setBoard(newBoard);
                 return true;
             }

         }
     }

        //col-בדיקת עמודה
        for (let i= 0;  i<board.length-3; i++){
            for (let j=0; j<board[i].length; j++){
                if (board[i][j].value !=="" && board[i+1][j].value===board[i][j].value && board[i+2][j].value===board[i][j].value && board[i+3][j].value===board[i][j].value){
                    const newBoard = [...board];
                    newBoard[i][j].isWinning = true;
                    newBoard[i+1][j].isWinning = true;
                    newBoard[i+2][j].isWinning = true;
                    newBoard[i+3][j].isWinning = true;
                    setBoard(newBoard);
                    return true;
                }

            }
        }

        // בדיקת אלכסון יורד משמאל לימין
        for (let i= 0;  i<board.length-3; i++){
            for (let j=0; j<board[i].length-3; j++){
                if (board[i][j].value !=="" && board[i+1][j+1].value===board[i][j].value && board[i+2][j+2].value===board[i][j].value && board[i+3][j+3].value===board[i][j].value){
                    const newBoard = [...board];
                    newBoard[i][j].isWinning = true;
                    newBoard[i+1][j+1].isWinning = true;
                    newBoard[i+2][j+2].isWinning = true;
                    newBoard[i+3][j+3].isWinning = true;
                    setBoard(newBoard);
                    return true;
                }

            }
        }
        // בדיקת אלכסון עולה משמאל לימין
        for (let i= 3;  i<board.length; i++){
            for (let j=0; j<board[i].length-3; j++){
                if (board[i][j].value !=="" && board[i-1][j+1].value===board[i][j].value && board[i-2][j+2].value===board[i][j].value && board[i-3][j+3].value===board[i][j].value){
                    const newBoard = [...board];
                    newBoard[i][j].isWinning = true;
                    newBoard[i-1][j+1].isWinning = true;
                    newBoard[i-2][j+2].isWinning = true;
                    newBoard[i-3][j+3].isWinning = true;
                    setBoard(newBoard);
                    return true;
                }

            }
        }

    }

    const newGame=()=>{
        setBoard(createBoard)
        setWinner(null);
        setPlayer("Red");
        setLastMove(null);
        setGameStarted(false); //כדי שבלחיצה על new game תהיה חזרה למסך בחירת הצבעים.
    }

    const isFull=()=>{
        for (let i = 0; i < board.length; i++) {
            for (let j = 0; j < board[i].length; j++) { //שינוי שהלולאה תרוץ עד המיקום I של הלוח משום שיש 7 עמודות
                if (board[i][j].value===""){
                    return false
                }
            }
        }
        return true
    };


    const updateScore = (currentBoard)=> {
        let redCount =0;
        let blueCount=0;

        for (let i=0; i<currentBoard.length; i++){
            for (let j=0; j<currentBoard[i].length; j++){
                if (currentBoard[i][j].value === "Red") {
                    redCount++;
                }else if (currentBoard[i][j].value === "Blue") {
                    blueCount ++;
                }
            }
        }

        setRedScore(redScore + redCount);
        setBlueScore(blueScore+blueCount);
    };

    return(
        <main>
            <h1>Four in a row </h1>

            {/*בחירת צבע לכל שחקן*/}
        {!gameStarted ?(
        <div className="color-setup">

            <p className="instructions-text">
                ברוכים הבאים לארבע בשורה! כל שחקן בתורו בוחר עמודה והאסימון נופל לתחתית.<br />
                הראשון שיוצר רצף של 4 אסימונים בצבע שלו (בשורה, בעמודה או באלכסון) מנצח!<br /><br />

                שימו לב לתוספות המשחק :<br />
                תוספת 1) ביטול מהלך,טיימר של 5 שניות לאחר כל מהלך המאפשר לבטל את הצעד האחרון לפני שהתור עובר ליריב<br />
                תוספת 4) בחירת צבעים-בחירת צבע אסימון אישי לכל שחקן לפני תחילת המשחק (ללא אפשרות לבחור צבע זהה)<br />
           תוספת 7)סטטיסטיקה וניקוד מצטבר-בסיום כל משחק נספרים אסימוני השחקנים על הלוח ומצטברים לאורך המשחקים<br />
                 תוספת 8) אנימציית נפילה-נפילה חלקה של האסימון מלמעלה למיקומו הסופי בעמודה<br /><br />
                אז יאללה, שנתחיל?<br />

            </p>
            <h2>Choose Player Colors</h2>

            <div>
                <label>Player 1 Color: </label>
                <select
                    value={player1Color}
                    onChange={(e) => setPlayer1Color(e.target.value)}
                >
                    {availableColors
                        .filter((color) => color !== player2Color)
                        .map((color) => (
                            <option key={color} value={color}>
                                {color}
                            </option>
                        ))}
                </select>
            </div>

            <div>
                <label>Player 2 Color: </label>
                <select
                    value={player2Color}
                    onChange={(e) => setPlayer2Color(e.target.value)}
                >
                    {availableColors
                        .filter((color) => color !== player1Color)
                        .map((color) => (
                            <option key={color} value={color}>
                                {color}
                            </option>
                        ))}
                </select>
            </div>

            <button onClick={() => setGameStarted(true)}>Start Game</button>
        </div>
    ) : (
        <>
            <div className="scoreboard">
                <p>Player 1 ({player1Color}) Score: {redScore} | Player 2 ({player2Color}) Score: {blueScore}</p>            </div>


            {winner === null ? (
                isFull() ? (
                    <h2>It's a draw!</h2>
                ) : (
                    <h2>Current turn: {player === "Red" ? `Player 1 (${player1Color})` : `Player 2 (${player2Color})`}</h2>                )
            ) : (
                <div className="winner-banner">
                    <h2>The winner is: {winner === "Red" ? `Player 1 (${player1Color})` : `Player 2 (${player2Color})`}</h2>                </div>


            )}

            {/* מציגים את קומפוננטת ה-Undo בתוך main רק כשיש מהלך פעיל להמתנה */}
            {lastMove !== null && (
                <UndoTimer
                    player={player === "Red" ? `Player 1 (${player1Color})` : `Player 2 (${player2Color})`}                    onUndo={handleUndo}
                    onTimeout={handleTimeout}
                />
            )}

            <table>
                <tbody>
                {
                    board.map((row,rowIndex) => {
                        return(
                            <tr key={rowIndex}>
                                {
                                    row.map((cell,colIndex) => {
                                        return(
                                            <td key={colIndex}>
                                                <button

                                                    //אנימציית נפילה
                                                 className={cell.value!== "" ? "drop-token": "" }
                                                    onClick={()=>handelClick(colIndex)}
                                                        style={{
                                                            backgroundColor: cell.isWinning ? "#22c55e" : cell.color,
                                                        "--row": rowIndex
                                                }
                                                }
                                                ></button>
                                            </td>
                                        )
                                    })
                                }
                            </tr>
                        )
                    })
                }
                </tbody>
            </table>

            <button onClick={newGame}> new game</button>
        </>
        )}
        </main>

    );


}

export default Forinarow;