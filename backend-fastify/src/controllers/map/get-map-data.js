import { Property } from "../../models/property.js";

/**
 * Get map data for all properties
 * @param {import("fastify").FastifyRequest} request 
 * @param {import("fastify").FastifyReply} reply 
 */
export const getMapData = async function (request, reply) {
  try {
    const properties = await Property.find({
      position: { $exists: true, lat: { $exists: true }, lng: { $exists: true } }
    }).select('name price position images address type property_id');

    const mapData = properties.map(property => ({
      id: property.property_id,
      title: property.name,
      price: property.price,
      type: property.type,
      address: property.address,
      location: property.position,
      image: property.images && property.images.length > 0 ? property.images[0] : property.profileImage
    }));

    reply.send({
      success: true,
      data: mapData,
      count: mapData.length
    });
  } catch (error) {
    reply.status(500).send({
      success: false,
      message: "Error fetching map data",
      error: error.message
    });
  }
};
