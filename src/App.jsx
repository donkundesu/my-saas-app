import React, { useState, useEffect } from 'react';
import { Send, User, LogOut, MessageSquare } from 'lucide-react';

export default function App() {
  const [userName, setUserName] = useState('');
  const [isNameSet, setIsNameSet] = useState(false);
  const [posts, setPosts] = useState([]);
  const [inputText, setInputText] = useState('');

  // 初回読み込み時にLocalStorageから名前と投稿データを取得
  useEffect(() => {
    const savedName = localStorage.getItem('practice_app_userName');
    if (savedName) {
      setUserName(savedName);
      setIsNameSet(true);
    }
    
    const savedPosts = localStorage.getItem('practice_app_posts');
    if (savedPosts) {
      setPosts(JSON.parse(savedPosts));
    }
  }, []);

  // 投稿が更新されたらLocalStorageに保存
  useEffect(() => {
    localStorage.setItem('practice_app_posts', JSON.stringify(posts));
  }, [posts]);

  // 名前の登録処理
  const handleSaveName = (e) => {
    e.preventDefault();
    if (userName.trim()) {
      localStorage.setItem('practice_app_userName', userName);
      setIsNameSet(true);
    }
  };

  // ログアウト（名前の再設定）処理
  const handleLogout = () => {
    localStorage.removeItem('practice_app_userName');
    setUserName('');
    setIsNameSet(false);
  };

  // 投稿処理
  const handlePost = (e) => {
    e.preventDefault();
    if (inputText.trim()) {
      const newPost = {
        id: Date.now(),
        text: inputText,
        author: userName,
        date: new Date().toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' })
      };
      setPosts([newPost, ...posts]);
      setInputText('');
    }
  };

  // --- 画面1: 名前登録画面 ---
  if (!isNameSet) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8">
          <div className="flex justify-center mb-6">
            <div className="bg-blue-100 p-3 rounded-full text-blue-600">
              <User size={32} />
            </div>
          </div>
          <h1 className="text-2xl font-bold text-center text-gray-800 mb-2">ようこそ！</h1>
          <p className="text-center text-gray-500 mb-8 text-sm">
            投稿者名を登録してください。<br/>次回以降の入力は不要になります。
          </p>
          <form onSubmit={handleSaveName} className="space-y-4">
            <div>
              <input
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                placeholder="あなたのお名前"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              登録してはじめる
            </button>
          </form>
        </div>
      </div>
    );
  }

  // --- 画面2: メインの掲示板画面 ---
  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-2xl mx-auto">
        {/* ヘッダー */}
        <div className="bg-white rounded-xl shadow-sm p-4 mb-6 flex items-center justify-between">
          <div className="flex items-center space-x-2 text-blue-600 font-bold text-lg">
            <MessageSquare size={24} />
            <span>ミニ掲示板</span>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-gray-600 text-sm">
              <span className="font-semibold text-gray-800">{userName}</span> さん
            </span>
            <button
              onClick={handleLogout}
              className="text-gray-400 hover:text-red-500 transition-colors flex items-center space-x-1 text-sm"
              title="名前を変更する"
            >
              <LogOut size={16} />
              <span className="hidden sm:inline">変更</span>
            </button>
          </div>
        </div>

        {/* 投稿フォーム */}
        <form onSubmit={handlePost} className="bg-white rounded-xl shadow-sm p-4 mb-6 flex space-x-2">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="いまどうしてる？"
            className="flex-1 px-4 py-2 bg-gray-100 border-transparent rounded-lg focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
          />
          <button
            type="submit"
            disabled={!inputText.trim()}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
          >
            <Send size={18} />
            <span className="hidden sm:inline">投稿</span>
          </button>
        </form>

        {/* 投稿一覧 */}
        <div className="space-y-4">
          {posts.length === 0 ? (
            <div className="text-center text-gray-400 py-12 bg-white rounded-xl shadow-sm border border-dashed border-gray-200">
              まだ投稿がありません。最初の投稿をしてみましょう！
            </div>
          ) : (
            posts.map((post) => (
              <div key={post.id} className="bg-white rounded-xl shadow-sm p-4 animate-fade-in-up">
                <div className="flex justify-between items-start mb-2">
                  <span className="font-bold text-gray-800">{post.author}</span>
                  <span className="text-xs text-gray-400">{post.date}</span>
                </div>
                <p className="text-gray-700 whitespace-pre-wrap">{post.text}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}