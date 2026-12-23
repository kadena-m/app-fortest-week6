import "dotenv/config";
import fetch from "node-fetch";

const baseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const apiKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const headers = {
  apikey: apiKey,
  Authorization: `Bearer ${apiKey}`,
  "Content-Type": "application/json",
  Prefer: "return=representation",
};

// Supabaseへのリクエスト
const request = async (method, query = "", body = null) => {
  const response = await fetch(
    `${baseUrl}/rest/v1/userTable${query}`,
    {
      method,
      headers,
      ...(body ? { body: JSON.stringify(body) } : {}),
    }
  );

  if (!response.ok) {
    const details = await response.text();
    throw new Error(`HTTP ${response.status}: ${details}`);
  }

  return await response.json();
};

// ① POST：ユーザーを追加
const addUser = async (username) => {
  const data = await request("POST", "", {
    id: 4,
    username,
  });
  console.log("①追加したユーザー:", data);
};

// ② UPDATE：名前を変更
const updateUser = async (id, newUsername) => {
  const data = await request(
    "PATCH",
    `?id=eq.${id}`,
    { username: newUsername }
  );

  if (data.length === 0) {
    throw new Error(`ID ${id} が見つかりません`);
  }

  console.log("②更新したユーザー:", data);
};

// ③ DELETE：ユーザーを削除
const deleteUser = async (id) => {
  const data = await request("DELETE", `?id=eq.${id}`);

  if (data.length === 0) {
    throw new Error(`ID ${id} が見つかりません`);
  }

  console.log(`③ユーザーID ${id} を削除しました:`, data);
};

// 実行する操作を選択
const main = async () => {
  try {
    const operation = process.argv[2];

    if (operation === "add") {
      await addUser("高橋風香");
    } else if (operation === "update") {
      await updateUser(4, "高橋花子");
    } else if (operation === "delete") {
      await deleteUser(4);
    } else {
      console.log("add / update / delete を指定してください");
    }
  } catch (error) {
    console.error("操作エラー:", error.message);
  }
};

main();