export async function apiRequest(path, options = {}) {
  let response;
  
  // 1. 只使用 Vite 支持的语法获取环境变量
  const baseUrl = import.meta.env?.VITE_API_URL || '';
  
  // 2. 动态拼接完整的请求 URL
  const fullUrl = path.startsWith('http') ? path : `${baseUrl}${path}`;

  try {
    // 3. 发送请求
    response = await fetch(fullUrl, {
      ...options,
      headers: {
        ...(options.body ? { 'Content-Type': 'application/json' } : {}),
        ...options.headers,
      },
    });
  } catch {
    throw new Error('无法连接后端服务');
  }

  let result;
  try {
    result = await response.json();
  } catch {
    throw new Error('后端返回了无效数据');
  }

  if (!response.ok || result.code !== 200) {
    throw new Error(result.message || '请求失败');
  }

  return result.data;
}