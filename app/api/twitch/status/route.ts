import { NextResponse } from 'next/server';

const TWITCH_CLIENT_ID = process.env.TWITCH_CLIENT_ID;
const TWITCH_CLIENT_SECRET = process.env.TWITCH_CLIENT_SECRET;
const TWITCH_USERNAME = process.env.TWITCH_USERNAME || 'tck10'; // Nome de usuário do streamer

interface TwitchTokenResponse {
  access_token: string;
  expires_in: number;
  token_type: string;
}

interface TwitchStreamResponse {
  data: Array<{
    id: string;
    user_id: string;
    user_login: string;
    user_name: string;
    game_id: string;
    game_name: string;
    type: string;
    title: string;
    viewer_count: number;
    started_at: string;
    language: string;
    thumbnail_url: string;
    tag_ids: string[];
    is_mature: boolean;
  }>;
}

export async function GET() {
  try {
    // Verificar se as credenciais estão configuradas
    if (!TWITCH_CLIENT_ID || !TWITCH_CLIENT_SECRET) {
      console.error('Twitch credentials not configured');
      return NextResponse.json(
        { error: 'Twitch API não configurada', isLive: false },
        { status: 500 }
      );
    }

    // 1. Obter token de acesso OAuth
    const tokenResponse = await fetch('https://id.twitch.tv/oauth2/token', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        client_id: TWITCH_CLIENT_ID,
        client_secret: TWITCH_CLIENT_SECRET,
        grant_type: 'client_credentials',
      }),
    });

    if (!tokenResponse.ok) {
      throw new Error('Failed to get Twitch token');
    }

    const tokenData: TwitchTokenResponse = await tokenResponse.json();

    // 2. Buscar informações do usuário para obter o user_id
    const userResponse = await fetch(
      `https://api.twitch.tv/helix/users?login=${TWITCH_USERNAME}`,
      {
        headers: {
          'Client-ID': TWITCH_CLIENT_ID,
          Authorization: `Bearer ${tokenData.access_token}`,
        },
      }
    );

    if (!userResponse.ok) {
      throw new Error('Failed to get user info');
    }

    const userData = await userResponse.json();
    
    if (!userData.data || userData.data.length === 0) {
      return NextResponse.json({ isLive: false, error: 'User not found' });
    }

    const userId = userData.data[0].id;

    // 3. Verificar se está ao vivo
    const streamResponse = await fetch(
      `https://api.twitch.tv/helix/streams?user_id=${userId}`,
      {
        headers: {
          'Client-ID': TWITCH_CLIENT_ID,
          Authorization: `Bearer ${tokenData.access_token}`,
        },
        next: { revalidate: 60 }, // Cache por 60 segundos
      }
    );

    if (!streamResponse.ok) {
      throw new Error('Failed to get stream status');
    }

    const streamData: TwitchStreamResponse = await streamResponse.json();
    const isLive = streamData.data && streamData.data.length > 0;

    if (isLive) {
      const stream = streamData.data[0];
      return NextResponse.json({
        isLive: true,
        title: stream.title,
        game: stream.game_name,
        viewers: stream.viewer_count,
        startedAt: stream.started_at,
        thumbnail: stream.thumbnail_url,
      });
    }

    return NextResponse.json({
      isLive: false,
    });
  } catch (error) {
    console.error('Twitch API Error:', error);
    return NextResponse.json(
      { error: 'Erro ao verificar status da Twitch', isLive: false },
      { status: 500 }
    );
  }
}

