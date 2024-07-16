/* eslint-disable */
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = {
  [K in keyof T]: T[K];
};
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & {
  [SubKey in K]?: Maybe<T[SubKey]>;
};
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & {
  [SubKey in K]: Maybe<T[SubKey]>;
};
export type MakeEmpty<
  T extends { [key: string]: unknown },
  K extends keyof T,
> = { [_ in K]?: never };
export type Incremental<T> =
  | T
  | {
      [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never;
    };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string };
  String: { input: string; output: string };
  Boolean: { input: boolean; output: boolean };
  Int: { input: number; output: number };
  Float: { input: number; output: number };
};

export type Mutation = {
  __typename?: 'Mutation';
  submitPlayer: Player;
};

export type MutationSubmitPlayerArgs = {
  input: PlayerInput;
};

export type Player = {
  __typename?: 'Player';
  asset: Scalars['String']['output'];
  id: Scalars['String']['output'];
  playerName: Scalars['String']['output'];
  realName: Scalars['String']['output'];
};

export type PlayerInput = {
  asset: Scalars['String']['input'];
  id: Scalars['String']['input'];
  playerName: Scalars['String']['input'];
  realName: Scalars['String']['input'];
};

export type PlayerSortInput = {
  sortBy?: InputMaybe<Scalars['String']['input']>;
  sortOrder?: InputMaybe<SortOrder>;
};

export type Query = {
  __typename?: 'Query';
  players: Array<Player>;
};

export type QueryPlayersArgs = {
  sort?: InputMaybe<PlayerSortInput>;
};

export enum SortOrder {
  Asc = 'ASC',
  Desc = 'DESC',
}
