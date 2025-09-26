import { useEffect, useState } from 'react';

// 데이터 fetching Custom Hook 작성하기
const useFetch = (url) => {
  // 1. data, loading, error 값에 대한 초기 값을 지정하세요.
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    // 2. 로딩 상태를 true로 변경합니다. ( 데이터 패칭 전 로딩 적용 )
    setLoading(true);
    setError(null); // 이전 에러 상태 초기화
    
    try {
      // 3. fetch 를 사용하여 인자로 받은 url에서 데이터를 받아온 후 data 상태를 업데이트 해주세요.
      const response = await fetch(url);
      
      // HTTP 응답이 성공적이지 않은 경우 에러 발생
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const result = await response.json();
      
      // API별 응답 형식이 다르므로 적절히 처리
      // Dog API: { "status": "success", "message": "이미지URL" }
      // Cat API: [{ "url": "이미지URL", ... }]
      setData(result);
      
    } catch (err) {
      // catch문을 사용하여 error 상태값을 사용하여 에러 핸들링 코드도 함께 작성해주세요.
      setError(err.message);
      console.error('Fetch error:', err);
    } finally {
      // 데이터를 받아온 후 상태를 업데이트 했다면, 상태를 다시 false로 변경해야 합니다.
      setLoading(false);
    }
  };

  // 4. useEffect를 사용하여 url이 변경되는 경우에만 fetchData 함수가 실행되도록 작성하세요.
  useEffect(() => {
    if (url) {
      fetchData();
    }
  }, [url]); // url이 dependency array(의존성 배열)에 포함되어 url 변경시에만 실행

  // 5. return문을 사용하여 다른 컴포넌트에서 접근할 수 있도록 총 3가지의 상태 값과 fetchData 함수를 리턴하세요.
  return { 
    data, 
    loading, 
    error, 
    fetchData // 수동으로 데이터를 다시 가져올 때 사용
  };
};

export default useFetch;
