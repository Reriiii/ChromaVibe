import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class SentimentService {
  constructor(private readonly httpService: HttpService) {}

  async analyze(text: string) {
    try {
      // Gọi sang Python Service đang chạy ở port 8000
      const response = await firstValueFrom(
        this.httpService.post('http://127.0.0.1:8000/predict', { text }),
      );
      return response.data; // Kết quả trả về: { label, score, hexColor }
    } catch (error) {
      console.error('AI Service Error:', error.message);
      // Fallback: Nếu AI chết, trả về mặc định để chat không bị lỗi
      return { label: 'neutral', score: 0, hexColor: '#E0E0E0' };
    }
  }
}