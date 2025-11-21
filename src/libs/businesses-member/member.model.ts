export interface BusinessMember {
  id: bigint;               
  business_id: bigint;      
  user_id: bigint;        
  role_id?: bigint;         
  joined_at: string;        
}
