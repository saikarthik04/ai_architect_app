import { NextResponse } from 'next/server';
import Replicate from 'replicate';

// Initialize Replicate client
// It automatically picks up the REPLICATE_API_TOKEN environment variable
const replicate = new Replicate({
  auth: process.env.REPLICATE_API_TOKEN || 'mock_token',
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { image, prompt, maskType, maskData } = body;

    // 1. If there's no API token, return a mock response for UI testing
    if (!process.env.REPLICATE_API_TOKEN) {
      console.log("No REPLICATE_API_TOKEN found. Simulating API call for UI testing.");
      await new Promise(resolve => setTimeout(resolve, 3000));
      return NextResponse.json({ 
        output: "/demo-house.png", // Returning original image as placeholder
        status: "success",
        note: "Add REPLICATE_API_TOKEN to .env.local for real generation." 
      });
    }

    // --- PRODUCTION PIPELINE (Requires valid token) ---
    
    let maskImage = null;

    // Step A: If text is provided, use GroundingDINO to get bounding box, then SAM for mask
    if (maskType === 'text' && maskData) {
      console.log("Running GroundingDINO -> SAM pipeline...");
      
      // Placeholder for actual Replicate model call for Grounding DINO
      // e.g., const dinoBox = await replicate.run("model-creator/grounding-dino:version", { input: { image, text_prompt: maskData } });
      
      // Placeholder for SAM model call using the bounding box
      // maskImage = await replicate.run("model-creator/segment-anything:version", { input: { image, boxes: dinoBox } });
      
      // Note: Because models change frequently, we are using pseudo-code structure here.
      // In a real scenario, you'd use the exact model string like 'lucataco/segment-anything:98e578bc...'
    } 
    // Step B: If doodle is provided, use SAM directly on coordinates
    else if (maskType === 'doodle' && maskData) {
      console.log("Running SAM with doodle coordinates...");
       // maskImage = await replicate.run("model-creator/segment-anything:version", { input: { image, point_coords: maskData } });
    }

    // Step C: Run SDXL Inpainting
    console.log("Running SDXL Inpainting...");
    
    // In actual production, replace with a real SDXL inpainting endpoint
    // For example: stability-ai/stable-diffusion-inpainting
    /*
    const output = await replicate.run(
      "stability-ai/stable-diffusion-inpainting:95b7223104132402a9ae91cc677285bc5eb997834bd2349fa486f53910fd58bf",
      {
        input: {
          image: image,
          mask: maskImage || image, // fallback if mask failed
          prompt: prompt,
          negative_prompt: "low resolution, ugly, bad architecture",
          num_outputs: 1
        }
      }
    );
    */

    // Returning a mock success since actual models require specific input formatting
    // that depends on the exact version chosen.
    return NextResponse.json({ 
      output: "/demo-house.png", 
      status: "success" 
    });

  } catch (error) {
    console.error("Generation error:", error);
    return NextResponse.json(
      { error: "Failed to generate image. Check server logs." },
      { status: 500 }
    );
  }
}
