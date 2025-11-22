export enum Sender {
  User = 'user',
  Bot = 'bot',
  System = 'system'
}

export interface Message {
  id: string;
  text: string;
  sender: Sender;
  timestamp: number;
}

export interface LoginState {
  google: boolean;
  microsoft: boolean;
  roblox: boolean;
}

export type LoginService = keyof LoginState;

export enum GameState {
  Login = 'LOGIN',
  Intro = 'INTRO',
  Playing = 'PLAYING',
  GameOver = 'GAMEOVER'
}