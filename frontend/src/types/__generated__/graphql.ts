export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  DateTime: { input: any; output: any; }
};

export type Address = {
  __typename?: 'Address';
  country?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  locality?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  number?: Maybe<Scalars['Int']['output']>;
  postcode?: Maybe<Scalars['String']['output']>;
  street?: Maybe<Scalars['String']['output']>;
  town?: Maybe<Scalars['String']['output']>;
};

export type AddressInput = {
  country?: InputMaybe<Scalars['String']['input']>;
  locality?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  number?: InputMaybe<Scalars['Int']['input']>;
  postcode?: InputMaybe<Scalars['String']['input']>;
  street?: InputMaybe<Scalars['String']['input']>;
  town?: InputMaybe<Scalars['String']['input']>;
};

export type Category = {
  __typename?: 'Category';
  id: Scalars['ID']['output'];
  name?: Maybe<Scalars['String']['output']>;
};

export type Listing = {
  __typename?: 'Listing';
  author?: Maybe<User>;
  category?: Maybe<Category>;
  createdDate?: Maybe<Scalars['DateTime']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  hasCollection?: Maybe<Scalars['Boolean']['output']>;
  hasDelivery?: Maybe<Scalars['Boolean']['output']>;
  id: Scalars['ID']['output'];
  images?: Maybe<Array<Maybe<ListingImage>>>;
  postageCost?: Maybe<Scalars['Float']['output']>;
  price?: Maybe<Scalars['Float']['output']>;
  status?: Maybe<ListingStatus>;
  title?: Maybe<Scalars['String']['output']>;
  viewCount?: Maybe<Scalars['Int']['output']>;
  watchCount?: Maybe<Scalars['Int']['output']>;
};

export type ListingImage = {
  __typename?: 'ListingImage';
  id: Scalars['ID']['output'];
  main?: Maybe<Scalars['Boolean']['output']>;
  sortOrder?: Maybe<Scalars['Int']['output']>;
};

export type ListingInput = {
  categoryId?: InputMaybe<Scalars['Int']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  hasCollection?: InputMaybe<Scalars['Boolean']['input']>;
  hasDelivery?: InputMaybe<Scalars['Boolean']['input']>;
  postageCost?: InputMaybe<Scalars['Float']['input']>;
  price?: InputMaybe<Scalars['Float']['input']>;
  statusId?: InputMaybe<Scalars['Int']['input']>;
  title?: InputMaybe<Scalars['String']['input']>;
};

export type ListingStatus = {
  __typename?: 'ListingStatus';
  description?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  name?: Maybe<Scalars['String']['output']>;
};

export type Mutation = {
  __typename?: 'Mutation';
  addBasketItem?: Maybe<Scalars['Boolean']['output']>;
  addView?: Maybe<Scalars['Boolean']['output']>;
  addWatch?: Maybe<Scalars['Boolean']['output']>;
  createListing?: Maybe<Listing>;
  createOrder?: Maybe<Scalars['Int']['output']>;
  createOrderLine?: Maybe<Scalars['Int']['output']>;
  createUser?: Maybe<User>;
  deleteListing?: Maybe<Scalars['Boolean']['output']>;
  editListing?: Maybe<Listing>;
  editUser?: Maybe<Scalars['Boolean']['output']>;
  removeBasketItem?: Maybe<Scalars['Boolean']['output']>;
  removeImages?: Maybe<Scalars['Boolean']['output']>;
  removeWatch?: Maybe<Scalars['Boolean']['output']>;
  setMainImage?: Maybe<Scalars['Boolean']['output']>;
  updateImage?: Maybe<Scalars['Boolean']['output']>;
};


export type MutationAddBasketItemArgs = {
  listingId: Scalars['Int']['input'];
};


export type MutationAddViewArgs = {
  listingId: Scalars['Int']['input'];
};


export type MutationAddWatchArgs = {
  listingId: Scalars['Int']['input'];
};


export type MutationCreateListingArgs = {
  listing: ListingInput;
};


export type MutationCreateOrderLineArgs = {
  deliveryOption?: InputMaybe<Scalars['String']['input']>;
  listingId: Scalars['Int']['input'];
  orderId: Scalars['Int']['input'];
};


export type MutationDeleteListingArgs = {
  id: Scalars['Int']['input'];
};


export type MutationEditListingArgs = {
  listing: ListingInput;
  listingId: Scalars['Int']['input'];
};


export type MutationEditUserArgs = {
  address: AddressInput;
};


export type MutationRemoveBasketItemArgs = {
  listingId: Scalars['Int']['input'];
};


export type MutationRemoveImagesArgs = {
  listingId: Scalars['Int']['input'];
  remainingImages?: InputMaybe<Array<InputMaybe<Scalars['Int']['input']>>>;
};


export type MutationRemoveWatchArgs = {
  listingId: Scalars['Int']['input'];
};


export type MutationSetMainImageArgs = {
  imageId: Scalars['Int']['input'];
  listingId: Scalars['Int']['input'];
};


export type MutationUpdateImageArgs = {
  imageId: Scalars['Int']['input'];
  listingId: Scalars['Int']['input'];
  main: Scalars['Boolean']['input'];
  sortOrder: Scalars['Int']['input'];
};

export type Order = {
  __typename?: 'Order';
  createdDate?: Maybe<Scalars['DateTime']['output']>;
  id: Scalars['ID']['output'];
  orderLines?: Maybe<Array<Maybe<OrderLine>>>;
  reference?: Maybe<Scalars['String']['output']>;
};

export type OrderInput = {
  country?: InputMaybe<Scalars['String']['input']>;
  locality?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  number?: InputMaybe<Scalars['Int']['input']>;
  postcode?: InputMaybe<Scalars['String']['input']>;
  street?: InputMaybe<Scalars['String']['input']>;
  town?: InputMaybe<Scalars['String']['input']>;
};

export type OrderLine = {
  __typename?: 'OrderLine';
  deliveryOption?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  listing?: Maybe<Listing>;
  status?: Maybe<OrderLineStatus>;
};

export type OrderLineStatus = {
  __typename?: 'OrderLineStatus';
  id: Scalars['ID']['output'];
  name?: Maybe<Scalars['String']['output']>;
};

export type Query = {
  __typename?: 'Query';
  categories?: Maybe<Array<Maybe<Category>>>;
  category?: Maybe<Category>;
  indexSearch?: Maybe<SearchResult>;
  listing?: Maybe<Listing>;
  listings?: Maybe<Array<Maybe<Listing>>>;
  me?: Maybe<User>;
  mostViewed?: Maybe<Array<Maybe<Listing>>>;
  order?: Maybe<Order>;
  search?: Maybe<Array<Maybe<Listing>>>;
  user?: Maybe<User>;
  users?: Maybe<Array<Maybe<User>>>;
};


export type QueryCategoryArgs = {
  categoryId?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryIndexSearchArgs = {
  categoryIds?: InputMaybe<Array<InputMaybe<Scalars['Int']['input']>>>;
  hasCollection?: InputMaybe<Scalars['Boolean']['input']>;
  hasDelivery?: InputMaybe<Scalars['Boolean']['input']>;
  pageNumber?: InputMaybe<Scalars['Int']['input']>;
  pageSize?: InputMaybe<Scalars['Int']['input']>;
  sortType?: InputMaybe<Scalars['String']['input']>;
  term?: InputMaybe<Scalars['String']['input']>;
};


export type QueryListingArgs = {
  id?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryOrderArgs = {
  orderId?: InputMaybe<Scalars['Int']['input']>;
};


export type QuerySearchArgs = {
  categoryId?: InputMaybe<Scalars['Int']['input']>;
  term?: InputMaybe<Scalars['String']['input']>;
};


export type QueryUserArgs = {
  id?: InputMaybe<Scalars['Int']['input']>;
};

export type SearchResult = {
  __typename?: 'SearchResult';
  listings?: Maybe<Array<Maybe<Listing>>>;
  resultCount?: Maybe<Scalars['Int']['output']>;
};

export type User = {
  __typename?: 'User';
  address?: Maybe<Address>;
  basketListings?: Maybe<Array<Maybe<Listing>>>;
  email?: Maybe<Scalars['String']['output']>;
  forename?: Maybe<Scalars['String']['output']>;
  googleId?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  listings?: Maybe<Array<Maybe<Listing>>>;
  orders?: Maybe<Array<Maybe<Order>>>;
  recentlyViewed?: Maybe<Array<Maybe<Listing>>>;
  surname?: Maybe<Scalars['String']['output']>;
  watchedListings?: Maybe<Array<Maybe<WatchedListing>>>;
};

export type UserInput = {
  email?: InputMaybe<Scalars['String']['input']>;
  googleId?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
};

export type WatchedListing = {
  __typename?: 'WatchedListing';
  listing: Listing;
  watchedDate?: Maybe<Scalars['DateTime']['output']>;
};
