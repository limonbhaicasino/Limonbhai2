import React, { useState } from "react"; 
import { Card, CardContent } from "@/components/ui/card"; 
import { Button } from "@/components/ui/button"; 
import { Coins, Dice3, Gift, User, Banknote, Share2, Home } from "lucide-react"; 
import { motion } from "framer-motion";

export default function LimonBhaiCasino() { 
  const [balance, setBalance] = useState(500); 
  const [bonus, setBonus] = useState(100); 
  const [message, setMessage] = useState(""); 
  const [deposit, setDeposit] = useState(0); 
  const [withdraw, setWithdraw] = useState(0); 
  const [referrals, setReferrals] = useState(3); 
  const [activeTab, setActiveTab] = useState("home");

  // Slot Game (random win/lose)
  const playSlot = () => { 
    if (balance < 50) return setMessage("Not enough balance to play!"); 
    const result = Math.random() > 0.5 ? 100 : -50; 
    setBalance(balance + result); 
    setMessage(result > 0 ? `You won ${result} coins! 🎉` : "You lost 50 coins ❌"); 
  };

  // Coin Flip Game
  const playCoinFlip = () => { 
    if (balance < 20) return setMessage("Not enough balance to flip!"); 
    const result = Math.random() > 0.5 ? 40 : -20; 
    setBalance(balance + result); 
    setMessage(result > 0 ? "You won the coin flip! 🪙" : "You lost the coin flip!"); 
  };

  // Number Guess Game
  const playGuess = () => { 
    if (balance < 30) return setMessage("Not enough balance to guess!"); 
    const guess = Math.floor(Math.random() * 10); 
    const win = guess === 7; 
    setBalance(balance + (win ? 200 : -30)); 
    setMessage(win ? "Lucky 7! You won 200 coins! 🍀" : "Wrong guess, lost 30 coins"); 
  };

  // Deposit (Demo only)
  const handleDeposit = () => { 
    if (deposit <= 0) return; 
    setBalance(balance + deposit); 
    setMessage(`Deposited ${deposit} Tk ✅`); 
    setDeposit(0); 
  };

  // Withdraw (Demo only)
  const handleWithdraw = () => { 
    if (withdraw <= 0 || withdraw > balance) return setMessage("Invalid withdraw amount!"); 
    setBalance(balance - withdraw); 
    setMessage(`Withdraw request of ${withdraw} Tk sent ✅ (Demo)`); 
    setWithdraw(0); 
  };

  return ( 
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white p-4 flex flex-col"> 
      {/* Header */} 
      <header className="flex justify-between items-center mb-6"> 
        <motion.h1 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-2xl font-bold text-yellow-400"> 
          🎰 Limon Bhai Casino 
        </motion.h1> 
        <User className="text-gray-300" /> 
      </header>

      {/* Balance Card */}
      <Card className="bg-gray-800 text-center mb-6">
        <CardContent>
          <h2 className="text-lg font-semibold flex justify-center items-center gap-2">
            <Coins className="text-yellow-400" /> Balance: {balance} Tk
          </h2>
          <p className="text-sm text-gray-400">Bonus: {bonus} Tk</p>
        </CardContent>
      </Card>

      {/* Message */}
      {message && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center mb-4 text-green-400">
          {message}
        </motion.div>
      )}

      {/* Content by Tabs */}
      <div className="flex-1">
        {activeTab === "home" && (
          <div className="text-center text-gray-400">
            <p>Welcome to Limon Bhai Casino 🎲</p>
            <p>Play games, earn bonuses and enjoy!</p>
          </div>
        )}

        {activeTab === "wallet" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <Card className="bg-gray-800">
              <CardContent className="p-4 text-center">
                <h3 className="flex justify-center items-center gap-2 mb-2"><Banknote /> Deposit</h3>
                <input type="number" value={deposit} onChange={(e) => setDeposit(Number(e.target.value))} className="w-full p-2 mb-2 rounded text-black" placeholder="Enter amount"/>
                <Button onClick={handleDeposit} className="bg-yellow-600 hover:bg-yellow-700 w-full">Deposit</Button>
              </CardContent>
            </Card>

            <Card className="bg-gray-800">
              <CardContent className="p-4 text-center">
                <h3 className="flex justify-center items-center gap-2 mb-2"><Banknote /> Withdraw</h3>
                <input type="number" value={withdraw} onChange={(e) => setWithdraw(Number(e.target.value))} className="w-full p-2 mb-2 rounded text-black" placeholder="Enter amount"/>
                <Button onClick={handleWithdraw} className="bg-red-600 hover:bg-red-700 w-full">Withdraw</Button>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === "games" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <Card className="bg-gray-800">
              <CardContent className="flex flex-col items-center p-4">
                <Dice3 className="text-purple-400 mb-2" />
                <h3 className="text-lg font-semibold mb-2">Slot Machine</h3>
                <Button onClick={playSlot} className="bg-purple-600 hover:bg-purple-700">Play (50 Tk)</Button>
              </CardContent>
            </Card>

            <Card className="bg-gray-800">
              <CardContent className="flex flex-col items-center p-4">
                <Coins className="text-blue-400 mb-2" />
                <h3 className="text-lg font-semibold mb-2">Coin Flip</h3>
                <Button onClick={playCoinFlip} className="bg-blue-600 hover:bg-blue-700">Flip (20 Tk)</Button>
              </CardContent>
            </Card>

            <Card className="bg-gray-800">
              <CardContent className="flex flex-col items-center p-4">
                <Gift className="text-green-400 mb-2" />
                <h3 className="text-lg font-semibold mb-2">Guess the Number</h3>
                <Button onClick={playGuess} className="bg-green-600 hover:bg-green-700">Guess (30 Tk)</Button>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === "referral" && (
          <Card className="bg-gray-800 mb-6">
            <CardContent className="p-4 text-center">
              <h3 className="flex justify-center items-center gap-2 mb-2"><Share2 /> Referral Program</h3>
              <p>You have invited <span className="text-yellow-400 font-bold">{referrals}</span> friends</p>
              <p>Total Earned: {referrals * 20} Tk</p>
              <Button className="mt-2 bg-teal-600 hover:bg-teal-700">Invite Friend</Button>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Navigation Menu */}
      <nav className="fixed bottom-0 left-0 right-0 bg-gray-900 border-t border-gray-700 flex justify-around py-2">
        <button onClick={() => setActiveTab("home")} className={`flex flex-col items-center ${activeTab === "home" ? "text-yellow-400" : "text-gray-400"}`}>
          <Home size={20} />
          <span className="text-xs">Home</span>
        </button>
        <button onClick={() => setActiveTab("wallet")} className={`flex flex-col items-center ${activeTab === "wallet" ? "text-yellow-400" : "text-gray-400"}`}>
          <Banknote size={20} />
          <span className="text-xs">Wallet</span>
        </button>
        <button onClick={() => setActiveTab("games")} className={`flex flex-col items-center ${activeTab === "games" ? "text-yellow-400" : "text-gray-400"}`}>
          <Dice3 size={20} />
          <span className="text-xs">Games</span>
        </button>
        <button onClick={() => setActiveTab("referral")} className={`flex flex-col items-center ${activeTab === "referral" ? "text-yellow-400" : "text-gray-400"}`}>
          <Share2 size={20} />
          <span className="text-xs">Referral</span>
        </button>
      </nav>

      {/* Footer */}
      <footer className="text-center text-gray-500 text-sm mt-6 mb-12">
        © 2025 Limon Bhai Casino (Demo Only)
      </footer>
    </div>
  ); 
}
