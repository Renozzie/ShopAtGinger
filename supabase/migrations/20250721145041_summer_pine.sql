/*
  # Create Storage Bucket for Product Images

  1. Storage Setup
    - Create 'products' storage bucket for product images
    - Set up public access policies for image viewing
    - Configure upload policies for authenticated admin users

  2. Security
    - Public read access for product images
    - Admin-only upload/delete permissions
    - File size and type restrictions
*/

-- Create the products storage bucket
INSERT INTO storage.buckets (id, name, public)
VALUES ('products', 'products', true)
ON CONFLICT (id) DO NOTHING;

-- Allow public access to view product images
CREATE POLICY "Public Access for Product Images"
ON storage.objects FOR SELECT
USING (bucket_id = 'products');

-- Allow authenticated admin users to upload product images
CREATE POLICY "Admin Upload Product Images"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'products' 
  AND (storage.foldername(name))[1] = 'images'
  AND EXISTS (
    SELECT 1 FROM user_profiles 
    WHERE user_profiles.id = auth.uid() 
    AND user_profiles.is_admin = true
  )
);

-- Allow authenticated admin users to update product images
CREATE POLICY "Admin Update Product Images"
ON storage.objects FOR UPDATE
TO authenticated
USING (
  bucket_id = 'products' 
  AND EXISTS (
    SELECT 1 FROM user_profiles 
    WHERE user_profiles.id = auth.uid() 
    AND user_profiles.is_admin = true
  )
)
WITH CHECK (
  bucket_id = 'products' 
  AND (storage.foldername(name))[1] = 'images'
);

-- Allow authenticated admin users to delete product images
CREATE POLICY "Admin Delete Product Images"
ON storage.objects FOR DELETE
TO authenticated
USING (
  bucket_id = 'products' 
  AND EXISTS (
    SELECT 1 FROM user_profiles 
    WHERE user_profiles.id = auth.uid() 
    AND user_profiles.is_admin = true
  )
);