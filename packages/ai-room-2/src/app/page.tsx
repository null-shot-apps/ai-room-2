'use client';

import { useState } from 'react';

type FoodEntry = {
  id: string;
  name: string;
  calories: number;
  time: string;
};

export default function CalorieTracker() {
  const [entries, setEntries] = useState<FoodEntry[]>([]);
  const [foodName, setFoodName] = useState('');
  const [calories, setCalories] = useState('');
  const [dailyGoal] = useState(2000);

  const totalCalories = entries.reduce((sum, entry) => sum + entry.calories, 0);
  const remaining = dailyGoal - totalCalories;
  const progress = Math.min((totalCalories / dailyGoal) * 100, 100);

  const addEntry = () => {
    if (!foodName.trim() || !calories || Number(calories) <= 0) return;

    const newEntry: FoodEntry = {
      id: Date.now().toString(),
      name: foodName.trim(),
      calories: Number(calories),
      time: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
    };

    setEntries([newEntry, ...entries]);
    setFoodName('');
    setCalories('');
  };

  const deleteEntry = (id: string) => {
    setEntries(entries.filter(entry => entry.id !== id));
  };

  return (
    <div className="min-h-[100dvh] bg-gradient-to-br from-emerald-50 to-teal-100 p-4 pb-20">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="text-center pt-8 pb-6">
          <h1 className="text-4xl font-bold text-emerald-900 mb-2">🍎 Calorie Tracker</h1>
          <p className="text-emerald-700">Track your daily intake</p>
        </div>

        {/* Progress Card */}
        <div className="bg-white rounded-3xl shadow-lg p-6 mb-6">
          <div className="flex justify-between items-center mb-4">
            <div>
              <p className="text-sm text-gray-600">Today</p>
              <p className="text-3xl font-bold text-emerald-900">{totalCalories}</p>
              <p className="text-sm text-gray-500">of {dailyGoal} cal</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600">Remaining</p>
              <p className={`text-2xl font-bold ${remaining >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                {remaining >= 0 ? remaining : 0}
              </p>
              <p className="text-sm text-gray-500">calories</p>
            </div>
          </div>
          
          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
            <div 
              className={`h-full rounded-full transition-all duration-500 ${
                progress >= 100 ? 'bg-red-500' : 'bg-emerald-500'
              }`}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Add Food Form */}
        <div className="bg-white rounded-3xl shadow-lg p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Add Food</h2>
          <div className="space-y-3">
            <input
              type="text"
              placeholder="Food name"
              value={foodName}
              onChange={(e) => setFoodName(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-emerald-500 focus:outline-none text-gray-800"
              onKeyPress={(e) => e.key === 'Enter' && addEntry()}
            />
            <input
              type="number"
              placeholder="Calories"
              value={calories}
              onChange={(e) => setCalories(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-emerald-500 focus:outline-none text-gray-800"
              onKeyPress={(e) => e.key === 'Enter' && addEntry()}
            />
            <button
              onClick={addEntry}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 rounded-xl transition-colors active:scale-95 transform"
            >
              Add Entry
            </button>
          </div>
        </div>

        {/* Entries List */}
        <div className="space-y-3">
          {entries.length === 0 ? (
            <div className="bg-white/50 rounded-2xl p-8 text-center">
              <p className="text-gray-500">No entries yet. Add your first meal!</p>
            </div>
          ) : (
            entries.map((entry) => (
              <div
                key={entry.id}
                className="bg-white rounded-2xl shadow p-4 flex items-center justify-between"
              >
                <div className="flex-1">
                  <p className="font-semibold text-gray-800">{entry.name}</p>
                  <p className="text-sm text-gray-500">{entry.time}</p>
                </div>
                <div className="flex items-center gap-3">
                  <p className="font-bold text-emerald-600 text-lg">{entry.calories} cal</p>
                  <button
                    onClick={() => deleteEntry(entry.id)}
                    className="text-red-500 hover:text-red-700 text-2xl leading-none active:scale-90 transform"
                  >
                    ×
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

