import {useState,useEffect} from "react";


function UndoTimer({player,onUndo,onTimeout}){
    const [seconds, setSeconds] = useState(5);

    useEffect(()=>{
    // אם הספירה הגיעה ל-0, מעבירים את התור ליריב
    if(seconds ===0){ //בכל פעם שהטיימר בודק את השניות , אם הגענו ל0 הוא קורא לONTIMEOUT כדי להעביר תור ועוצר מיד
        onTimeout();
        return;
    }

    // אחרת, מחכים שנייה אחת ומורידים 1 מהספירה
    const timer = setTimeout(() => {
        setSeconds(seconds -1);
    },1000);

    // ניקוי הטיימר אם הקומפוננטה נעלמת (למשל כי לחצו על UNDO)
    return () => clearTimeout(timer);
}, [seconds]);

return (
    <div className = "undo-box" >
        <p> {player}, you have {seconds}s to undo your move:</p>
        <button onClick = {onUndo}>UNDO</button>
    </div>


);
}
export default UndoTimer;