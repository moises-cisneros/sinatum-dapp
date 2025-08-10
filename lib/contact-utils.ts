export interface ContactMethods {
    whatsapp?: string
    discord?: string
    telegram?: string
    other?: string
}

export function extractContactMethods(profileData: any): ContactMethods {
    if (!profileData) return {}

    const contactMethods: ContactMethods = {}

    // WhatsApp
    if (profileData.whatsapp) {
        contactMethods.whatsapp = profileData.whatsapp
    }

    // Discord
    if (profileData.discord) {
        contactMethods.discord = profileData.discord
    }

    // Telegram
    if (profileData.telegram) {
        contactMethods.telegram = profileData.telegram
    }

    // Other methods (prioritize email, then phone, then other fields)
    if (profileData.email) {
        contactMethods.other = profileData.email
    } else if (profileData.phone) {
        contactMethods.other = profileData.phone
    } else if (profileData.twitter) {
        contactMethods.other = `Twitter: ${profileData.twitter}`
    } else if (profileData.github) {
        contactMethods.other = `GitHub: ${profileData.github}`
    } else if (profileData.linkedin) {
        contactMethods.other = `LinkedIn: ${profileData.linkedin}`
    }

    return contactMethods
}

// Utility to check if a user has any contact methods configured
export function hasContactMethods(contactMethods: ContactMethods): boolean {
    return Object.values(contactMethods).some(method => method && method.trim() !== '')
}

// Utility to get available contact method count
export function getContactMethodCount(contactMethods: ContactMethods): number {
    return Object.values(contactMethods).filter(method => method && method.trim() !== '').length
}
