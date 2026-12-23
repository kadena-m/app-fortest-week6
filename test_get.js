import "dotenv/config";
import fetch from "node-fetch";

const baseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const apiKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Supabaseからデータを取得する共通処理
const getData = async (query = "") => {
  const url = `${baseUrl}/rest/v1/userTable${query}`;

  const response = await fetch(url, {
    method: "GET",
    headers: {
      apikey: apiKey,
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
     const errorDetails = await response.text();
     console.error("Supabaseエラー詳細:", errorDetails);
    throw new Error(`HTTPエラー！ステータス: ${response.status}`);
  }

  return await response.json();
};

// ① 全ユーザーを取得
const fetchAllUsers = async () => {
  const url = `${baseUrl}/rest/v1/userTable`;
  console.log("リクエストURL:", url);

  const data = await getData();
  console.log("①取得したユーザー一覧:", data);
};

// ② idとusernameだけを取得
const fetchSelectedColumns = async () => {
  const data = await getData("?select=id,username");
  console.log("②選択したカラムのみ:", data);
};

// ③ 名前を指定して取得
const fetchUserByName = async (username) => {
  const name = encodeURIComponent(username);
  const data = await getData(
    `?username=eq.${name}&select=id,username`
  );

  console.log(`③ユーザー名「${username}」のデータ:`, data);
};

// ④ 作成日時の新しい順に取得
const fetchSortedUsers = async (order = "desc") => {
  const data = await getData(
    `?select=id,username,created_at&order=created_at.${order}`
  );

  console.log(`④作成日時降順（${order}）のユーザー一覧:`, data);
};

// 4つのGETリクエストを順番に実行
const main = async () => {
  try {
    await fetchAllUsers();
    await fetchSelectedColumns();
    await fetchUserByName("田中太郎");
    await fetchSortedUsers("desc");
  } catch (error) {
    console.error("取得エラー:", error.message);
  }
};

main();