-- Fix infinite recursion in user_roles RLS policy
-- Drop the existing recursive policy
DROP POLICY IF EXISTS "Admins can manage all roles" ON public.user_roles;

-- Create new policy using the security definer function to avoid recursion
CREATE POLICY "Admins can manage all roles"
  ON public.user_roles
  FOR ALL
  USING (public.has_role(auth.uid(), 'admin'::app_role));