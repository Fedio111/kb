import https from 'https';

const DEEPSEEK_API_KEY = 'sk-7add4a513120450986056a2216c3230d'; // 直接在这里填写密钥

function callDeepSeek() {
    const data = JSON.stringify({
        model: "deepseek-chat",
        messages: [
            { role: "system", content: "You are a helpful assistant." },
            { role: "user", content: "Hello!" }
        ],
        max_tokens: 100
    });

    const options = {
        hostname: 'api.deepseek.com',
        port: 443,
        path: '/chat/completions',
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${DEEPSEEK_API_KEY}`,
            'Content-Length': data.length
        }
    };

    const req = https.request(options, (res) => {
        let responseData = '';

        res.on('data', (chunk) => {
            responseData += chunk;
        });

        res.on('end', () => {
            try {
                const result = JSON.parse(responseData);
                console.log('DeepSeek 回复:', result.choices[0].message.content);
            } catch (error) {
                console.error('解析响应失败:', error);
                console.log('原始响应:', responseData);
            }
        });
    });

    req.on('error', (error) => {
        console.error('请求失败:', error);
    });

    req.write(data);
    req.end();
}

callDeepSeek();