// Offline sample matching the Review Desk Demo contributor 01 mapping.
window.RURALPULSE_DEMO_SUBMISSIONS = [
  {
    "id": "RP-001-DEMO-Q",
    "createdAt": 1795620719877,
    "submittedAt": 1795620959877,
    "reviewedAt": null,
    "status": "pending",
    "title": "Overhead water tank near Uruli Kanchan",
    "assetName": "Overhead water tank near Uruli Kanchan",
    "demo": {
      "dataset": "field-review-demo-v1",
      "caseId": "CASE-001",
      "variant": 1,
      "style": "Field observation",
      "reviewerId": "rev-demo"
    },
    "categories": [
      "water"
    ],
    "primaryCategory": "water",
    "description": "On-site photo showing the raised tank and its support columns. Submitted for the village asset inventory.",
    "photo": {
      "src": "demo-photos/04_location_bad.jpg"
    },
    "gps": {
      "lat": 18.4872,
      "lng": 74.1331,
      "acc": 5,
      "source": "exif"
    },
    "location": {
      "village": "Uruli Kanchan",
      "ward": "4",
      "state": "Maharashtra",
      "district": "Pune",
      "taluka": "Haveli",
      "pin": "412202",
      "verified": true
    },
    "audit": {
      "brightness": 54,
      "contrast": 48,
      "sharpness": 57,
      "duplicateOf": null,
      "duplicateStatus": "clear"
    },
    "privacy": {
      "people": false,
      "private": false,
      "sign": false
    },
    "rejectReason": "",
    "rejectNote": "",
    "flagReason": "",
    "assignedTo": [
      "rev-demo"
    ],
    "flaggedBy": "",
    "flagHistory": [],
    "decisionLog": []
  },
  {
    "id": "RP-025-NEHA-Q",
    "createdAt": 1795456559877,
    "submittedAt": 1795457279877,
    "reviewedAt": null,
    "status": "pending",
    "title": "Health centre after dusk inventory follow-up",
    "assetName": "Health centre after dusk inventory follow-up",
    "demo": {
      "dataset": "field-review-demo-v1",
      "caseId": "CASE-025",
      "variant": 5,
      "style": "Registry follow-up",
      "reviewerId": "rev-neha"
    },
    "categories": [
      "health"
    ],
    "primaryCategory": "health",
    "description": "Follow-up record for Mulshi showing the clinic frontage at night. Compare with earlier records where available.",
    "photo": {
      "src": "demo-photos/01_clarity_bad.jpg"
    },
    "gps": {
      "lat": 18.4902,
      "lng": 73.5052,
      "acc": 5,
      "source": "exif"
    },
    "location": {
      "village": "Mulshi",
      "ward": "2",
      "state": "Maharashtra",
      "district": "Pune",
      "taluka": "Mulshi",
      "pin": "412108",
      "verified": true
    },
    "audit": {
      "brightness": 21,
      "contrast": 29,
      "sharpness": 18,
      "duplicateOf": null,
      "duplicateStatus": "clear"
    },
    "privacy": {
      "people": false,
      "private": false,
      "sign": false
    },
    "rejectReason": "",
    "rejectNote": "",
    "flagReason": "",
    "assignedTo": [
      "rev-neha"
    ],
    "flaggedBy": "",
    "flagHistory": [],
    "decisionLog": []
  },
  {
    "id": "RP-049-IMRAN-Q",
    "createdAt": 1794998639877,
    "submittedAt": 1794998879877,
    "reviewedAt": 1795639389071,
    "status": "flagged",
    "title": "Kirana shopfront inventory follow-up",
    "assetName": "Kirana shopfront inventory follow-up",
    "demo": {
      "dataset": "field-review-demo-v1",
      "caseId": "CASE-049",
      "variant": 5,
      "style": "Registry follow-up",
      "reviewerId": "rev-imran"
    },
    "categories": [
      "market"
    ],
    "primaryCategory": "market",
    "description": "Follow-up record for Shirur showing the grocery shop entrance and goods on display. Compare with earlier records where available.",
    "photo": {
      "src": "demo-photos/03_category_good.jpg"
    },
    "gps": {
      "lat": 18.83,
      "lng": 74.3751,
      "acc": 5,
      "source": "exif"
    },
    "location": {
      "village": "Shirur",
      "ward": "1",
      "state": "Maharashtra",
      "district": "Pune",
      "taluka": "Shirur",
      "pin": "412208",
      "verified": true
    },
    "audit": {
      "brightness": 76,
      "contrast": 67,
      "sharpness": 74,
      "duplicateOf": "RP-049-IMRAN-1"
    },
    "privacy": {
      "people": false,
      "private": false,
      "sign": false
    },
    "rejectReason": "",
    "rejectNote": "",
    "flagReason": "Category does not match the photo",
    "assignedTo": [
      "rev-asha",
      "rev-sunil",
      "rev-neha"
    ],
    "flaggedBy": "rev-imran",
    "flagHistory": [
      {
        "at": 1795639389071,
        "by": "rev-imran",
        "reason": "Category does not match the photo",
        "note": "",
        "assignedTo": [
          "rev-asha",
          "rev-sunil",
          "rev-neha"
        ]
      }
    ],
    "decisionLog": [
      {
        "at": 1795639389071,
        "by": "rev-imran",
        "action": "flagged",
        "reason": "Category does not match the photo",
        "note": "",
        "assignedTo": [
          "rev-asha",
          "rev-sunil",
          "rev-neha"
        ]
      }
    ]
  },
  {
    "id": "RP-001-DEMO-5",
    "createdAt": 1795465199877,
    "submittedAt": 1795465439877,
    "reviewedAt": 1795490639877,
    "status": "rejected",
    "title": "Overhead water tank inventory follow-up",
    "assetName": "Overhead water tank inventory follow-up",
    "demo": {
      "dataset": "field-review-demo-v1",
      "caseId": "CASE-001",
      "variant": 5,
      "style": "Registry follow-up",
      "reviewerId": "rev-demo"
    },
    "categories": [
      "water"
    ],
    "primaryCategory": "water",
    "description": "Follow-up record for Uruli Kanchan showing the raised tank and its support columns. Compare with earlier records where available.",
    "photo": {
      "src": "demo-photos/04_location_bad.jpg"
    },
    "gps": {
      "lat": 18.4872,
      "lng": 74.1331,
      "acc": 5,
      "source": "exif"
    },
    "location": {
      "village": "Uruli Kanchan",
      "ward": "4",
      "state": "Maharashtra",
      "district": "Pune",
      "taluka": "Haveli",
      "pin": "412202",
      "verified": true
    },
    "audit": {
      "brightness": 54,
      "contrast": 48,
      "sharpness": 57,
      "duplicateOf": "RP-001-DEMO-1"
    },
    "privacy": {
      "people": false,
      "private": false,
      "sign": false
    },
    "rejectReason": "Duplicate submission",
    "rejectNote": "The same photo already has an accepted record for this case.",
    "flagReason": "",
    "assignedTo": [],
    "flaggedBy": "",
    "flagHistory": [],
    "decisionLog": [
      {
        "at": 1795490639877,
        "by": "rev-demo",
        "action": "rejected",
        "note": "The same photo already has an accepted record for this case.",
        "reason": "Duplicate submission"
      }
    ]
  },
  {
    "id": "RP-001-IMRAN-5",
    "createdAt": 1795465199877,
    "submittedAt": 1795465439877,
    "reviewedAt": 1795490639877,
    "status": "rejected",
    "title": "Overhead water tank inventory follow-up",
    "assetName": "Overhead water tank inventory follow-up",
    "demo": {
      "dataset": "field-review-demo-v1",
      "caseId": "CASE-001",
      "variant": 5,
      "style": "Registry follow-up",
      "reviewerId": "rev-imran"
    },
    "categories": [
      "water"
    ],
    "primaryCategory": "water",
    "description": "Follow-up record for Uruli Kanchan showing the raised tank and its support columns. Compare with earlier records where available.",
    "photo": {
      "src": "demo-photos/04_location_bad.jpg"
    },
    "gps": {
      "lat": 18.4872,
      "lng": 74.1331,
      "acc": 5,
      "source": "exif"
    },
    "location": {
      "village": "Uruli Kanchan",
      "ward": "4",
      "state": "Maharashtra",
      "district": "Pune",
      "taluka": "Haveli",
      "pin": "412202",
      "verified": true
    },
    "audit": {
      "brightness": 54,
      "contrast": 48,
      "sharpness": 57,
      "duplicateOf": "RP-001-IMRAN-1"
    },
    "privacy": {
      "people": false,
      "private": false,
      "sign": false
    },
    "rejectReason": "Duplicate submission",
    "rejectNote": "The same photo already has an accepted record for this case.",
    "flagReason": "",
    "assignedTo": [],
    "flaggedBy": "",
    "flagHistory": [],
    "decisionLog": [
      {
        "at": 1795490639877,
        "by": "rev-imran",
        "action": "rejected",
        "note": "The same photo already has an accepted record for this case.",
        "reason": "Duplicate submission"
      }
    ]
  },
  {
    "id": "RP-001-DEMO-4",
    "createdAt": 1795292399877,
    "submittedAt": 1795292639877,
    "reviewedAt": 1795314239877,
    "status": "approved",
    "title": "Public access at overhead water tank",
    "assetName": "Public access at overhead water tank",
    "demo": {
      "dataset": "field-review-demo-v1",
      "caseId": "CASE-001",
      "variant": 4,
      "style": "Access survey",
      "reviewerId": "rev-demo"
    },
    "categories": [
      "water"
    ],
    "primaryCategory": "water",
    "description": "Access survey shows the raised tank and its support columns. Please verify the approach and entrance against this view.",
    "photo": {
      "src": "demo-photos/04_location_bad.jpg"
    },
    "gps": {
      "lat": 18.4872,
      "lng": 74.1331,
      "acc": 5,
      "source": "exif"
    },
    "location": {
      "village": "Uruli Kanchan",
      "ward": "4",
      "state": "Maharashtra",
      "district": "Pune",
      "taluka": "Haveli",
      "pin": "412202",
      "verified": true
    },
    "audit": {
      "brightness": 54,
      "contrast": 48,
      "sharpness": 57,
      "duplicateOf": null,
      "duplicateStatus": "clear"
    },
    "privacy": {
      "people": false,
      "private": false,
      "sign": false
    },
    "rejectReason": "",
    "rejectNote": "",
    "flagReason": "",
    "assignedTo": [],
    "flaggedBy": "",
    "flagHistory": [],
    "decisionLog": [
      {
        "at": 1795314239877,
        "by": "rev-demo",
        "action": "approved",
        "note": "The photo shows the raised tank and its support columns. The category and location evidence are consistent."
      }
    ]
  },
  {
    "id": "RP-001-IMRAN-4",
    "createdAt": 1795292399877,
    "submittedAt": 1795292639877,
    "reviewedAt": 1795314239877,
    "status": "approved",
    "title": "Public access at overhead water tank",
    "assetName": "Public access at overhead water tank",
    "demo": {
      "dataset": "field-review-demo-v1",
      "caseId": "CASE-001",
      "variant": 4,
      "style": "Access survey",
      "reviewerId": "rev-imran"
    },
    "categories": [
      "water"
    ],
    "primaryCategory": "water",
    "description": "Access survey shows the raised tank and its support columns. Please verify the approach and entrance against this view.",
    "photo": {
      "src": "demo-photos/04_location_bad.jpg"
    },
    "gps": {
      "lat": 18.4872,
      "lng": 74.1331,
      "acc": 5,
      "source": "exif"
    },
    "location": {
      "village": "Uruli Kanchan",
      "ward": "4",
      "state": "Maharashtra",
      "district": "Pune",
      "taluka": "Haveli",
      "pin": "412202",
      "verified": true
    },
    "audit": {
      "brightness": 54,
      "contrast": 48,
      "sharpness": 57,
      "duplicateOf": null,
      "duplicateStatus": "clear"
    },
    "privacy": {
      "people": false,
      "private": false,
      "sign": false
    },
    "rejectReason": "",
    "rejectNote": "",
    "flagReason": "",
    "assignedTo": [],
    "flaggedBy": "",
    "flagHistory": [],
    "decisionLog": [
      {
        "at": 1795314239877,
        "by": "rev-imran",
        "action": "approved",
        "note": "The photo shows the raised tank and its support columns. The category and location evidence are consistent."
      }
    ]
  },
  {
    "id": "RP-001-DEMO-3",
    "createdAt": 1795119599877,
    "submittedAt": 1795119839877,
    "reviewedAt": 1795137839877,
    "status": "rejected",
    "title": "Overhead water tank condition check",
    "assetName": "Overhead water tank condition check",
    "demo": {
      "dataset": "field-review-demo-v1",
      "caseId": "CASE-001",
      "variant": 3,
      "style": "Condition survey",
      "reviewerId": "rev-demo"
    },
    "categories": [
      "water"
    ],
    "primaryCategory": "water",
    "description": "Condition survey photo documenting the raised tank and its support columns. Assess only the parts visible from the public side.",
    "photo": {
      "src": "demo-photos/04_location_bad.jpg"
    },
    "gps": {
      "lat": 18.5622,
      "lng": 74.0581,
      "acc": 16,
      "source": "device"
    },
    "location": {
      "village": "Uruli Kanchan",
      "ward": "4",
      "state": "Maharashtra",
      "district": "Pune",
      "taluka": "Haveli",
      "pin": "412202",
      "verified": false
    },
    "audit": {
      "brightness": 54,
      "contrast": 48,
      "sharpness": 57,
      "duplicateOf": null,
      "duplicateStatus": "clear"
    },
    "privacy": {
      "people": false,
      "private": false,
      "sign": false
    },
    "rejectReason": "Location could not be verified",
    "rejectNote": "Retake the photo at the declared site with location enabled.",
    "flagReason": "",
    "assignedTo": [],
    "flaggedBy": "",
    "flagHistory": [],
    "decisionLog": [
      {
        "at": 1795137839877,
        "by": "rev-demo",
        "action": "rejected",
        "note": "Retake the photo at the declared site with location enabled.",
        "reason": "Location could not be verified"
      }
    ]
  },
  {
    "id": "RP-001-IMRAN-3",
    "createdAt": 1795119599877,
    "submittedAt": 1795119839877,
    "reviewedAt": 1795137839877,
    "status": "rejected",
    "title": "Overhead water tank condition check",
    "assetName": "Overhead water tank condition check",
    "demo": {
      "dataset": "field-review-demo-v1",
      "caseId": "CASE-001",
      "variant": 3,
      "style": "Condition survey",
      "reviewerId": "rev-imran"
    },
    "categories": [
      "water"
    ],
    "primaryCategory": "water",
    "description": "Condition survey photo documenting the raised tank and its support columns. Assess only the parts visible from the public side.",
    "photo": {
      "src": "demo-photos/04_location_bad.jpg"
    },
    "gps": {
      "lat": 18.5622,
      "lng": 74.0581,
      "acc": 16,
      "source": "device"
    },
    "location": {
      "village": "Uruli Kanchan",
      "ward": "4",
      "state": "Maharashtra",
      "district": "Pune",
      "taluka": "Haveli",
      "pin": "412202",
      "verified": false
    },
    "audit": {
      "brightness": 54,
      "contrast": 48,
      "sharpness": 57,
      "duplicateOf": null,
      "duplicateStatus": "clear"
    },
    "privacy": {
      "people": false,
      "private": false,
      "sign": false
    },
    "rejectReason": "Location could not be verified",
    "rejectNote": "Retake the photo at the declared site with location enabled.",
    "flagReason": "",
    "assignedTo": [],
    "flaggedBy": "",
    "flagHistory": [],
    "decisionLog": [
      {
        "at": 1795137839877,
        "by": "rev-imran",
        "action": "rejected",
        "note": "Retake the photo at the declared site with location enabled.",
        "reason": "Location could not be verified"
      }
    ]
  },
  {
    "id": "RP-001-DEMO-2",
    "createdAt": 1794946799877,
    "submittedAt": 1794947039877,
    "reviewedAt": 1794961439877,
    "status": "approved",
    "title": "Overhead water tank / Ward 4",
    "assetName": "Overhead water tank / Ward 4",
    "demo": {
      "dataset": "field-review-demo-v1",
      "caseId": "CASE-001",
      "variant": 2,
      "style": "Ward inventory",
      "reviewerId": "rev-demo"
    },
    "categories": [
      "water"
    ],
    "primaryCategory": "water",
    "description": "Ward listing for Uruli Kanchan. The frame includes the raised tank and its support columns.",
    "photo": {
      "src": "demo-photos/04_location_bad.jpg"
    },
    "gps": {
      "lat": 18.4872,
      "lng": 74.1331,
      "acc": 5,
      "source": "exif"
    },
    "location": {
      "village": "Uruli Kanchan",
      "ward": "4",
      "state": "Maharashtra",
      "district": "Pune",
      "taluka": "Haveli",
      "pin": "412202",
      "verified": true
    },
    "audit": {
      "brightness": 54,
      "contrast": 48,
      "sharpness": 57,
      "duplicateOf": null,
      "duplicateStatus": "clear"
    },
    "privacy": {
      "people": false,
      "private": false,
      "sign": false
    },
    "rejectReason": "",
    "rejectNote": "",
    "flagReason": "",
    "assignedTo": [],
    "flaggedBy": "",
    "flagHistory": [],
    "decisionLog": [
      {
        "at": 1794961439877,
        "by": "rev-demo",
        "action": "approved",
        "note": "The photo shows the raised tank and its support columns. The category and location evidence are consistent."
      }
    ]
  },
  {
    "id": "RP-001-IMRAN-2",
    "createdAt": 1794946799877,
    "submittedAt": 1794947039877,
    "reviewedAt": 1794961439877,
    "status": "approved",
    "title": "Overhead water tank / Ward 4",
    "assetName": "Overhead water tank / Ward 4",
    "demo": {
      "dataset": "field-review-demo-v1",
      "caseId": "CASE-001",
      "variant": 2,
      "style": "Ward inventory",
      "reviewerId": "rev-imran"
    },
    "categories": [
      "water"
    ],
    "primaryCategory": "water",
    "description": "Ward listing for Uruli Kanchan. The frame includes the raised tank and its support columns.",
    "photo": {
      "src": "demo-photos/04_location_bad.jpg"
    },
    "gps": {
      "lat": 18.4872,
      "lng": 74.1331,
      "acc": 5,
      "source": "exif"
    },
    "location": {
      "village": "Uruli Kanchan",
      "ward": "4",
      "state": "Maharashtra",
      "district": "Pune",
      "taluka": "Haveli",
      "pin": "412202",
      "verified": true
    },
    "audit": {
      "brightness": 54,
      "contrast": 48,
      "sharpness": 57,
      "duplicateOf": null,
      "duplicateStatus": "clear"
    },
    "privacy": {
      "people": false,
      "private": false,
      "sign": false
    },
    "rejectReason": "",
    "rejectNote": "",
    "flagReason": "",
    "assignedTo": [],
    "flaggedBy": "",
    "flagHistory": [],
    "decisionLog": [
      {
        "at": 1794961439877,
        "by": "rev-imran",
        "action": "approved",
        "note": "The photo shows the raised tank and its support columns. The category and location evidence are consistent."
      }
    ]
  },
  {
    "id": "RP-001-DEMO-1",
    "createdAt": 1794773999877,
    "submittedAt": 1794774239877,
    "reviewedAt": 1794785039877,
    "status": "approved",
    "title": "Overhead water tank near Uruli Kanchan",
    "assetName": "Overhead water tank near Uruli Kanchan",
    "demo": {
      "dataset": "field-review-demo-v1",
      "caseId": "CASE-001",
      "variant": 1,
      "style": "Field observation",
      "reviewerId": "rev-demo"
    },
    "categories": [
      "water"
    ],
    "primaryCategory": "water",
    "description": "On-site photo showing the raised tank and its support columns. Submitted for the village asset inventory.",
    "photo": {
      "src": "demo-photos/04_location_bad.jpg"
    },
    "gps": {
      "lat": 18.4872,
      "lng": 74.1331,
      "acc": 5,
      "source": "exif"
    },
    "location": {
      "village": "Uruli Kanchan",
      "ward": "4",
      "state": "Maharashtra",
      "district": "Pune",
      "taluka": "Haveli",
      "pin": "412202",
      "verified": true
    },
    "audit": {
      "brightness": 54,
      "contrast": 48,
      "sharpness": 57,
      "duplicateOf": null,
      "duplicateStatus": "clear"
    },
    "privacy": {
      "people": false,
      "private": false,
      "sign": false
    },
    "rejectReason": "",
    "rejectNote": "",
    "flagReason": "",
    "assignedTo": [],
    "flaggedBy": "",
    "flagHistory": [],
    "decisionLog": [
      {
        "at": 1794785039877,
        "by": "rev-demo",
        "action": "approved",
        "note": "The photo shows the raised tank and its support columns. The category and location evidence are consistent."
      }
    ]
  },
  {
    "id": "RP-001-IMRAN-1",
    "createdAt": 1794773999877,
    "submittedAt": 1794774239877,
    "reviewedAt": 1794785039877,
    "status": "approved",
    "title": "Overhead water tank near Uruli Kanchan",
    "assetName": "Overhead water tank near Uruli Kanchan",
    "demo": {
      "dataset": "field-review-demo-v1",
      "caseId": "CASE-001",
      "variant": 1,
      "style": "Field observation",
      "reviewerId": "rev-imran"
    },
    "categories": [
      "water"
    ],
    "primaryCategory": "water",
    "description": "On-site photo showing the raised tank and its support columns. Submitted for the village asset inventory.",
    "photo": {
      "src": "demo-photos/04_location_bad.jpg"
    },
    "gps": {
      "lat": 18.4872,
      "lng": 74.1331,
      "acc": 5,
      "source": "exif"
    },
    "location": {
      "village": "Uruli Kanchan",
      "ward": "4",
      "state": "Maharashtra",
      "district": "Pune",
      "taluka": "Haveli",
      "pin": "412202",
      "verified": true
    },
    "audit": {
      "brightness": 54,
      "contrast": 48,
      "sharpness": 57,
      "duplicateOf": null,
      "duplicateStatus": "clear"
    },
    "privacy": {
      "people": false,
      "private": false,
      "sign": false
    },
    "rejectReason": "",
    "rejectNote": "",
    "flagReason": "",
    "assignedTo": [],
    "flaggedBy": "",
    "flagHistory": [],
    "decisionLog": [
      {
        "at": 1794785039877,
        "by": "rev-imran",
        "action": "approved",
        "note": "The photo shows the raised tank and its support columns. The category and location evidence are consistent."
      }
    ]
  },
  {
    "id": "RP-025-NEHA-5",
    "createdAt": 1789417199877,
    "submittedAt": 1789417919877,
    "reviewedAt": 1789446719877,
    "status": "rejected",
    "title": "Health centre after dusk inventory follow-up",
    "assetName": "Health centre after dusk inventory follow-up",
    "demo": {
      "dataset": "field-review-demo-v1",
      "caseId": "CASE-025",
      "variant": 5,
      "style": "Registry follow-up",
      "reviewerId": "rev-neha"
    },
    "categories": [
      "health"
    ],
    "primaryCategory": "health",
    "description": "Follow-up record for Mulshi showing the clinic frontage at night. Compare with earlier records where available.",
    "photo": {
      "src": "demo-photos/01_clarity_bad.jpg"
    },
    "gps": {
      "lat": 18.4902,
      "lng": 73.5052,
      "acc": 5,
      "source": "exif"
    },
    "location": {
      "village": "Mulshi",
      "ward": "2",
      "state": "Maharashtra",
      "district": "Pune",
      "taluka": "Mulshi",
      "pin": "412108",
      "verified": true
    },
    "audit": {
      "brightness": 21,
      "contrast": 29,
      "sharpness": 18,
      "duplicateOf": null,
      "duplicateStatus": "clear"
    },
    "privacy": {
      "people": false,
      "private": false,
      "sign": false
    },
    "rejectReason": "Blurry or out of focus",
    "rejectNote": "Reshoot in daylight from the front so the sign and entrance are readable.",
    "flagReason": "",
    "assignedTo": [],
    "flaggedBy": "",
    "flagHistory": [],
    "decisionLog": [
      {
        "at": 1789446719877,
        "by": "rev-neha",
        "action": "rejected",
        "note": "Reshoot in daylight from the front so the sign and entrance are readable.",
        "reason": "Blurry or out of focus"
      }
    ]
  },
  {
    "id": "RP-025-DEMO-5",
    "createdAt": 1789417199877,
    "submittedAt": 1789417919877,
    "reviewedAt": 1789446719877,
    "status": "rejected",
    "title": "Health centre after dusk inventory follow-up",
    "assetName": "Health centre after dusk inventory follow-up",
    "demo": {
      "dataset": "field-review-demo-v1",
      "caseId": "CASE-025",
      "variant": 5,
      "style": "Registry follow-up",
      "reviewerId": "rev-demo"
    },
    "categories": [
      "health"
    ],
    "primaryCategory": "health",
    "description": "Follow-up record for Mulshi showing the clinic frontage at night. Compare with earlier records where available.",
    "photo": {
      "src": "demo-photos/01_clarity_bad.jpg"
    },
    "gps": {
      "lat": 18.4902,
      "lng": 73.5052,
      "acc": 5,
      "source": "exif"
    },
    "location": {
      "village": "Mulshi",
      "ward": "2",
      "state": "Maharashtra",
      "district": "Pune",
      "taluka": "Mulshi",
      "pin": "412108",
      "verified": true
    },
    "audit": {
      "brightness": 21,
      "contrast": 29,
      "sharpness": 18,
      "duplicateOf": null,
      "duplicateStatus": "clear"
    },
    "privacy": {
      "people": false,
      "private": false,
      "sign": false
    },
    "rejectReason": "Blurry or out of focus",
    "rejectNote": "Reshoot in daylight from the front so the sign and entrance are readable.",
    "flagReason": "",
    "assignedTo": [],
    "flaggedBy": "",
    "flagHistory": [],
    "decisionLog": [
      {
        "at": 1789446719877,
        "by": "rev-demo",
        "action": "rejected",
        "note": "Reshoot in daylight from the front so the sign and entrance are readable.",
        "reason": "Blurry or out of focus"
      }
    ]
  },
  {
    "id": "RP-025-NEHA-4",
    "createdAt": 1789244399877,
    "submittedAt": 1789245119877,
    "reviewedAt": 1789270319877,
    "status": "rejected",
    "title": "Public access at health centre after dusk",
    "assetName": "Public access at health centre after dusk",
    "demo": {
      "dataset": "field-review-demo-v1",
      "caseId": "CASE-025",
      "variant": 4,
      "style": "Access survey",
      "reviewerId": "rev-neha"
    },
    "categories": [
      "health"
    ],
    "primaryCategory": "health",
    "description": "Access survey shows the clinic frontage at night. Please verify the approach and entrance against this view.",
    "photo": {
      "src": "demo-photos/01_clarity_bad.jpg"
    },
    "gps": {
      "lat": 18.4902,
      "lng": 73.5052,
      "acc": 5,
      "source": "exif"
    },
    "location": {
      "village": "Mulshi",
      "ward": "2",
      "state": "Maharashtra",
      "district": "Pune",
      "taluka": "Mulshi",
      "pin": "412108",
      "verified": true
    },
    "audit": {
      "brightness": 21,
      "contrast": 29,
      "sharpness": 18,
      "duplicateOf": null,
      "duplicateStatus": "clear"
    },
    "privacy": {
      "people": false,
      "private": false,
      "sign": false
    },
    "rejectReason": "Blurry or out of focus",
    "rejectNote": "Reshoot in daylight from the front so the sign and entrance are readable.",
    "flagReason": "",
    "assignedTo": [],
    "flaggedBy": "",
    "flagHistory": [],
    "decisionLog": [
      {
        "at": 1789270319877,
        "by": "rev-neha",
        "action": "rejected",
        "note": "Reshoot in daylight from the front so the sign and entrance are readable.",
        "reason": "Blurry or out of focus"
      }
    ]
  },
  {
    "id": "RP-025-DEMO-4",
    "createdAt": 1789244399877,
    "submittedAt": 1789245119877,
    "reviewedAt": 1789270319877,
    "status": "rejected",
    "title": "Public access at health centre after dusk",
    "assetName": "Public access at health centre after dusk",
    "demo": {
      "dataset": "field-review-demo-v1",
      "caseId": "CASE-025",
      "variant": 4,
      "style": "Access survey",
      "reviewerId": "rev-demo"
    },
    "categories": [
      "health"
    ],
    "primaryCategory": "health",
    "description": "Access survey shows the clinic frontage at night. Please verify the approach and entrance against this view.",
    "photo": {
      "src": "demo-photos/01_clarity_bad.jpg"
    },
    "gps": {
      "lat": 18.4902,
      "lng": 73.5052,
      "acc": 5,
      "source": "exif"
    },
    "location": {
      "village": "Mulshi",
      "ward": "2",
      "state": "Maharashtra",
      "district": "Pune",
      "taluka": "Mulshi",
      "pin": "412108",
      "verified": true
    },
    "audit": {
      "brightness": 21,
      "contrast": 29,
      "sharpness": 18,
      "duplicateOf": null,
      "duplicateStatus": "clear"
    },
    "privacy": {
      "people": false,
      "private": false,
      "sign": false
    },
    "rejectReason": "Blurry or out of focus",
    "rejectNote": "Reshoot in daylight from the front so the sign and entrance are readable.",
    "flagReason": "",
    "assignedTo": [],
    "flaggedBy": "",
    "flagHistory": [],
    "decisionLog": [
      {
        "at": 1789270319877,
        "by": "rev-demo",
        "action": "rejected",
        "note": "Reshoot in daylight from the front so the sign and entrance are readable.",
        "reason": "Blurry or out of focus"
      }
    ]
  },
  {
    "id": "RP-025-NEHA-3",
    "createdAt": 1789071599877,
    "submittedAt": 1789072319877,
    "reviewedAt": 1789093919877,
    "status": "rejected",
    "title": "Health centre after dusk condition check",
    "assetName": "Health centre after dusk condition check",
    "demo": {
      "dataset": "field-review-demo-v1",
      "caseId": "CASE-025",
      "variant": 3,
      "style": "Condition survey",
      "reviewerId": "rev-neha"
    },
    "categories": [
      "health"
    ],
    "primaryCategory": "health",
    "description": "Condition survey photo documenting the clinic frontage at night. Assess only the parts visible from the public side.",
    "photo": {
      "src": "demo-photos/01_clarity_bad.jpg"
    },
    "gps": {
      "lat": 18.4902,
      "lng": 73.5052,
      "acc": 5,
      "source": "exif"
    },
    "location": {
      "village": "Mulshi",
      "ward": "2",
      "state": "Maharashtra",
      "district": "Pune",
      "taluka": "Mulshi",
      "pin": "412108",
      "verified": true
    },
    "audit": {
      "brightness": 21,
      "contrast": 29,
      "sharpness": 18,
      "duplicateOf": null,
      "duplicateStatus": "clear"
    },
    "privacy": {
      "people": false,
      "private": false,
      "sign": false
    },
    "rejectReason": "Blurry or out of focus",
    "rejectNote": "Reshoot in daylight from the front so the sign and entrance are readable.",
    "flagReason": "",
    "assignedTo": [],
    "flaggedBy": "",
    "flagHistory": [],
    "decisionLog": [
      {
        "at": 1789093919877,
        "by": "rev-neha",
        "action": "rejected",
        "note": "Reshoot in daylight from the front so the sign and entrance are readable.",
        "reason": "Blurry or out of focus"
      }
    ]
  },
  {
    "id": "RP-025-DEMO-3",
    "createdAt": 1789071599877,
    "submittedAt": 1789072319877,
    "reviewedAt": 1789093919877,
    "status": "rejected",
    "title": "Health centre after dusk condition check",
    "assetName": "Health centre after dusk condition check",
    "demo": {
      "dataset": "field-review-demo-v1",
      "caseId": "CASE-025",
      "variant": 3,
      "style": "Condition survey",
      "reviewerId": "rev-demo"
    },
    "categories": [
      "health"
    ],
    "primaryCategory": "health",
    "description": "Condition survey photo documenting the clinic frontage at night. Assess only the parts visible from the public side.",
    "photo": {
      "src": "demo-photos/01_clarity_bad.jpg"
    },
    "gps": {
      "lat": 18.4902,
      "lng": 73.5052,
      "acc": 5,
      "source": "exif"
    },
    "location": {
      "village": "Mulshi",
      "ward": "2",
      "state": "Maharashtra",
      "district": "Pune",
      "taluka": "Mulshi",
      "pin": "412108",
      "verified": true
    },
    "audit": {
      "brightness": 21,
      "contrast": 29,
      "sharpness": 18,
      "duplicateOf": null,
      "duplicateStatus": "clear"
    },
    "privacy": {
      "people": false,
      "private": false,
      "sign": false
    },
    "rejectReason": "Blurry or out of focus",
    "rejectNote": "Reshoot in daylight from the front so the sign and entrance are readable.",
    "flagReason": "",
    "assignedTo": [],
    "flaggedBy": "",
    "flagHistory": [],
    "decisionLog": [
      {
        "at": 1789093919877,
        "by": "rev-demo",
        "action": "rejected",
        "note": "Reshoot in daylight from the front so the sign and entrance are readable.",
        "reason": "Blurry or out of focus"
      }
    ]
  },
  {
    "id": "RP-025-NEHA-2",
    "createdAt": 1788898799877,
    "submittedAt": 1788899519877,
    "reviewedAt": 1788917519877,
    "status": "rejected",
    "title": "Health centre after dusk / Ward 2",
    "assetName": "Health centre after dusk / Ward 2",
    "demo": {
      "dataset": "field-review-demo-v1",
      "caseId": "CASE-025",
      "variant": 2,
      "style": "Ward inventory",
      "reviewerId": "rev-neha"
    },
    "categories": [
      "health"
    ],
    "primaryCategory": "health",
    "description": "Ward listing for Mulshi. The frame includes the clinic frontage at night.",
    "photo": {
      "src": "demo-photos/01_clarity_bad.jpg"
    },
    "gps": {
      "lat": 18.4902,
      "lng": 73.5052,
      "acc": 5,
      "source": "exif"
    },
    "location": {
      "village": "Mulshi",
      "ward": "2",
      "state": "Maharashtra",
      "district": "Pune",
      "taluka": "Mulshi",
      "pin": "412108",
      "verified": true
    },
    "audit": {
      "brightness": 21,
      "contrast": 29,
      "sharpness": 18,
      "duplicateOf": null,
      "duplicateStatus": "clear"
    },
    "privacy": {
      "people": false,
      "private": false,
      "sign": false
    },
    "rejectReason": "Blurry or out of focus",
    "rejectNote": "Reshoot in daylight from the front so the sign and entrance are readable.",
    "flagReason": "",
    "assignedTo": [],
    "flaggedBy": "",
    "flagHistory": [],
    "decisionLog": [
      {
        "at": 1788917519877,
        "by": "rev-neha",
        "action": "rejected",
        "note": "Reshoot in daylight from the front so the sign and entrance are readable.",
        "reason": "Blurry or out of focus"
      }
    ]
  },
  {
    "id": "RP-025-DEMO-2",
    "createdAt": 1788898799877,
    "submittedAt": 1788899519877,
    "reviewedAt": 1788917519877,
    "status": "rejected",
    "title": "Health centre after dusk / Ward 2",
    "assetName": "Health centre after dusk / Ward 2",
    "demo": {
      "dataset": "field-review-demo-v1",
      "caseId": "CASE-025",
      "variant": 2,
      "style": "Ward inventory",
      "reviewerId": "rev-demo"
    },
    "categories": [
      "health"
    ],
    "primaryCategory": "health",
    "description": "Ward listing for Mulshi. The frame includes the clinic frontage at night.",
    "photo": {
      "src": "demo-photos/01_clarity_bad.jpg"
    },
    "gps": {
      "lat": 18.4902,
      "lng": 73.5052,
      "acc": 5,
      "source": "exif"
    },
    "location": {
      "village": "Mulshi",
      "ward": "2",
      "state": "Maharashtra",
      "district": "Pune",
      "taluka": "Mulshi",
      "pin": "412108",
      "verified": true
    },
    "audit": {
      "brightness": 21,
      "contrast": 29,
      "sharpness": 18,
      "duplicateOf": null,
      "duplicateStatus": "clear"
    },
    "privacy": {
      "people": false,
      "private": false,
      "sign": false
    },
    "rejectReason": "Blurry or out of focus",
    "rejectNote": "Reshoot in daylight from the front so the sign and entrance are readable.",
    "flagReason": "",
    "assignedTo": [],
    "flaggedBy": "",
    "flagHistory": [],
    "decisionLog": [
      {
        "at": 1788917519877,
        "by": "rev-demo",
        "action": "rejected",
        "note": "Reshoot in daylight from the front so the sign and entrance are readable.",
        "reason": "Blurry or out of focus"
      }
    ]
  },
  {
    "id": "RP-025-NEHA-1",
    "createdAt": 1788725999877,
    "submittedAt": 1788726719877,
    "reviewedAt": 1788741119877,
    "status": "rejected",
    "title": "Health centre after dusk near Mulshi",
    "assetName": "Health centre after dusk near Mulshi",
    "demo": {
      "dataset": "field-review-demo-v1",
      "caseId": "CASE-025",
      "variant": 1,
      "style": "Field observation",
      "reviewerId": "rev-neha"
    },
    "categories": [
      "health"
    ],
    "primaryCategory": "health",
    "description": "On-site photo showing the clinic frontage at night. Submitted for the village asset inventory.",
    "photo": {
      "src": "demo-photos/01_clarity_bad.jpg"
    },
    "gps": {
      "lat": 18.4902,
      "lng": 73.5052,
      "acc": 5,
      "source": "exif"
    },
    "location": {
      "village": "Mulshi",
      "ward": "2",
      "state": "Maharashtra",
      "district": "Pune",
      "taluka": "Mulshi",
      "pin": "412108",
      "verified": true
    },
    "audit": {
      "brightness": 21,
      "contrast": 29,
      "sharpness": 18,
      "duplicateOf": null,
      "duplicateStatus": "clear"
    },
    "privacy": {
      "people": false,
      "private": false,
      "sign": false
    },
    "rejectReason": "Blurry or out of focus",
    "rejectNote": "Reshoot in daylight from the front so the sign and entrance are readable.",
    "flagReason": "",
    "assignedTo": [],
    "flaggedBy": "",
    "flagHistory": [],
    "decisionLog": [
      {
        "at": 1788741119877,
        "by": "rev-neha",
        "action": "rejected",
        "note": "Reshoot in daylight from the front so the sign and entrance are readable.",
        "reason": "Blurry or out of focus"
      }
    ]
  },
  {
    "id": "RP-025-DEMO-1",
    "createdAt": 1788725999877,
    "submittedAt": 1788726719877,
    "reviewedAt": 1788741119877,
    "status": "rejected",
    "title": "Health centre after dusk near Mulshi",
    "assetName": "Health centre after dusk near Mulshi",
    "demo": {
      "dataset": "field-review-demo-v1",
      "caseId": "CASE-025",
      "variant": 1,
      "style": "Field observation",
      "reviewerId": "rev-demo"
    },
    "categories": [
      "health"
    ],
    "primaryCategory": "health",
    "description": "On-site photo showing the clinic frontage at night. Submitted for the village asset inventory.",
    "photo": {
      "src": "demo-photos/01_clarity_bad.jpg"
    },
    "gps": {
      "lat": 18.4902,
      "lng": 73.5052,
      "acc": 5,
      "source": "exif"
    },
    "location": {
      "village": "Mulshi",
      "ward": "2",
      "state": "Maharashtra",
      "district": "Pune",
      "taluka": "Mulshi",
      "pin": "412108",
      "verified": true
    },
    "audit": {
      "brightness": 21,
      "contrast": 29,
      "sharpness": 18,
      "duplicateOf": null,
      "duplicateStatus": "clear"
    },
    "privacy": {
      "people": false,
      "private": false,
      "sign": false
    },
    "rejectReason": "Blurry or out of focus",
    "rejectNote": "Reshoot in daylight from the front so the sign and entrance are readable.",
    "flagReason": "",
    "assignedTo": [],
    "flaggedBy": "",
    "flagHistory": [],
    "decisionLog": [
      {
        "at": 1788741119877,
        "by": "rev-demo",
        "action": "rejected",
        "note": "Reshoot in daylight from the front so the sign and entrance are readable.",
        "reason": "Blurry or out of focus"
      }
    ]
  },
  {
    "id": "RP-049-IMRAN-5",
    "createdAt": 1780517999877,
    "submittedAt": 1780518239877,
    "reviewedAt": 1780550639877,
    "status": "rejected",
    "title": "Kirana shopfront inventory follow-up",
    "assetName": "Kirana shopfront inventory follow-up",
    "demo": {
      "dataset": "field-review-demo-v1",
      "caseId": "CASE-049",
      "variant": 5,
      "style": "Registry follow-up",
      "reviewerId": "rev-imran"
    },
    "categories": [
      "market"
    ],
    "primaryCategory": "market",
    "description": "Follow-up record for Shirur showing the grocery shop entrance and goods on display. Compare with earlier records where available.",
    "photo": {
      "src": "demo-photos/03_category_good.jpg"
    },
    "gps": {
      "lat": 18.83,
      "lng": 74.3751,
      "acc": 5,
      "source": "exif"
    },
    "location": {
      "village": "Shirur",
      "ward": "1",
      "state": "Maharashtra",
      "district": "Pune",
      "taluka": "Shirur",
      "pin": "412208",
      "verified": true
    },
    "audit": {
      "brightness": 76,
      "contrast": 67,
      "sharpness": 74,
      "duplicateOf": "RP-049-IMRAN-1"
    },
    "privacy": {
      "people": false,
      "private": false,
      "sign": false
    },
    "rejectReason": "Duplicate submission",
    "rejectNote": "The same photo already has an accepted record for this case.",
    "flagReason": "",
    "assignedTo": [],
    "flaggedBy": "",
    "flagHistory": [],
    "decisionLog": [
      {
        "at": 1780550639877,
        "by": "rev-imran",
        "action": "rejected",
        "note": "The same photo already has an accepted record for this case.",
        "reason": "Duplicate submission"
      }
    ]
  },
  {
    "id": "RP-049-SUNIL-5",
    "createdAt": 1780517999877,
    "submittedAt": 1780518239877,
    "reviewedAt": 1780550639877,
    "status": "rejected",
    "title": "Kirana shopfront inventory follow-up",
    "assetName": "Kirana shopfront inventory follow-up",
    "demo": {
      "dataset": "field-review-demo-v1",
      "caseId": "CASE-049",
      "variant": 5,
      "style": "Registry follow-up",
      "reviewerId": "rev-sunil"
    },
    "categories": [
      "market"
    ],
    "primaryCategory": "market",
    "description": "Follow-up record for Shirur showing the grocery shop entrance and goods on display. Compare with earlier records where available.",
    "photo": {
      "src": "demo-photos/03_category_good.jpg"
    },
    "gps": {
      "lat": 18.83,
      "lng": 74.3751,
      "acc": 5,
      "source": "exif"
    },
    "location": {
      "village": "Shirur",
      "ward": "1",
      "state": "Maharashtra",
      "district": "Pune",
      "taluka": "Shirur",
      "pin": "412208",
      "verified": true
    },
    "audit": {
      "brightness": 76,
      "contrast": 67,
      "sharpness": 74,
      "duplicateOf": "RP-049-SUNIL-1"
    },
    "privacy": {
      "people": false,
      "private": false,
      "sign": false
    },
    "rejectReason": "Duplicate submission",
    "rejectNote": "The same photo already has an accepted record for this case.",
    "flagReason": "",
    "assignedTo": [],
    "flaggedBy": "",
    "flagHistory": [],
    "decisionLog": [
      {
        "at": 1780550639877,
        "by": "rev-sunil",
        "action": "rejected",
        "note": "The same photo already has an accepted record for this case.",
        "reason": "Duplicate submission"
      }
    ]
  },
  {
    "id": "RP-049-IMRAN-4",
    "createdAt": 1780345199877,
    "submittedAt": 1780345439877,
    "reviewedAt": 1780374239877,
    "status": "approved",
    "title": "Public access at kirana shopfront",
    "assetName": "Public access at kirana shopfront",
    "demo": {
      "dataset": "field-review-demo-v1",
      "caseId": "CASE-049",
      "variant": 4,
      "style": "Access survey",
      "reviewerId": "rev-imran"
    },
    "categories": [
      "market"
    ],
    "primaryCategory": "market",
    "description": "Access survey shows the grocery shop entrance and goods on display. Please verify the approach and entrance against this view.",
    "photo": {
      "src": "demo-photos/03_category_good.jpg"
    },
    "gps": {
      "lat": 18.83,
      "lng": 74.3751,
      "acc": 5,
      "source": "exif"
    },
    "location": {
      "village": "Shirur",
      "ward": "1",
      "state": "Maharashtra",
      "district": "Pune",
      "taluka": "Shirur",
      "pin": "412208",
      "verified": true
    },
    "audit": {
      "brightness": 76,
      "contrast": 67,
      "sharpness": 74,
      "duplicateOf": null,
      "duplicateStatus": "clear"
    },
    "privacy": {
      "people": false,
      "private": false,
      "sign": false
    },
    "rejectReason": "",
    "rejectNote": "",
    "flagReason": "",
    "assignedTo": [],
    "flaggedBy": "",
    "flagHistory": [],
    "decisionLog": [
      {
        "at": 1780374239877,
        "by": "rev-imran",
        "action": "approved",
        "note": "The photo shows the grocery shop entrance and goods on display. The category and location evidence are consistent."
      }
    ]
  },
  {
    "id": "RP-049-SUNIL-4",
    "createdAt": 1780345199877,
    "submittedAt": 1780345439877,
    "reviewedAt": 1780374239877,
    "status": "approved",
    "title": "Public access at kirana shopfront",
    "assetName": "Public access at kirana shopfront",
    "demo": {
      "dataset": "field-review-demo-v1",
      "caseId": "CASE-049",
      "variant": 4,
      "style": "Access survey",
      "reviewerId": "rev-sunil"
    },
    "categories": [
      "market"
    ],
    "primaryCategory": "market",
    "description": "Access survey shows the grocery shop entrance and goods on display. Please verify the approach and entrance against this view.",
    "photo": {
      "src": "demo-photos/03_category_good.jpg"
    },
    "gps": {
      "lat": 18.83,
      "lng": 74.3751,
      "acc": 5,
      "source": "exif"
    },
    "location": {
      "village": "Shirur",
      "ward": "1",
      "state": "Maharashtra",
      "district": "Pune",
      "taluka": "Shirur",
      "pin": "412208",
      "verified": true
    },
    "audit": {
      "brightness": 76,
      "contrast": 67,
      "sharpness": 74,
      "duplicateOf": null,
      "duplicateStatus": "clear"
    },
    "privacy": {
      "people": false,
      "private": false,
      "sign": false
    },
    "rejectReason": "",
    "rejectNote": "",
    "flagReason": "",
    "assignedTo": [],
    "flaggedBy": "",
    "flagHistory": [],
    "decisionLog": [
      {
        "at": 1780374239877,
        "by": "rev-sunil",
        "action": "approved",
        "note": "The photo shows the grocery shop entrance and goods on display. The category and location evidence are consistent."
      }
    ]
  },
  {
    "id": "RP-049-IMRAN-3",
    "createdAt": 1780172399877,
    "submittedAt": 1780172639877,
    "reviewedAt": 1780197839877,
    "status": "rejected",
    "title": "Kirana shopfront condition check",
    "assetName": "Kirana shopfront condition check",
    "demo": {
      "dataset": "field-review-demo-v1",
      "caseId": "CASE-049",
      "variant": 3,
      "style": "Condition survey",
      "reviewerId": "rev-imran"
    },
    "categories": [
      "market"
    ],
    "primaryCategory": "market",
    "description": "Condition survey photo documenting the grocery shop entrance and goods on display. Assess only the parts visible from the public side.",
    "photo": {
      "src": "demo-photos/03_category_good.jpg"
    },
    "gps": {
      "lat": 18.9026,
      "lng": 74.301,
      "acc": 16,
      "source": "device"
    },
    "location": {
      "village": "Shirur",
      "ward": "1",
      "state": "Maharashtra",
      "district": "Pune",
      "taluka": "Shirur",
      "pin": "412208",
      "verified": false
    },
    "audit": {
      "brightness": 76,
      "contrast": 67,
      "sharpness": 74,
      "duplicateOf": null,
      "duplicateStatus": "clear"
    },
    "privacy": {
      "people": false,
      "private": false,
      "sign": false
    },
    "rejectReason": "Location could not be verified",
    "rejectNote": "Retake the photo at the declared site with location enabled.",
    "flagReason": "",
    "assignedTo": [],
    "flaggedBy": "",
    "flagHistory": [],
    "decisionLog": [
      {
        "at": 1780197839877,
        "by": "rev-imran",
        "action": "rejected",
        "note": "Retake the photo at the declared site with location enabled.",
        "reason": "Location could not be verified"
      }
    ]
  },
  {
    "id": "RP-049-SUNIL-3",
    "createdAt": 1780172399877,
    "submittedAt": 1780172639877,
    "reviewedAt": 1780197839877,
    "status": "rejected",
    "title": "Kirana shopfront condition check",
    "assetName": "Kirana shopfront condition check",
    "demo": {
      "dataset": "field-review-demo-v1",
      "caseId": "CASE-049",
      "variant": 3,
      "style": "Condition survey",
      "reviewerId": "rev-sunil"
    },
    "categories": [
      "market"
    ],
    "primaryCategory": "market",
    "description": "Condition survey photo documenting the grocery shop entrance and goods on display. Assess only the parts visible from the public side.",
    "photo": {
      "src": "demo-photos/03_category_good.jpg"
    },
    "gps": {
      "lat": 18.9026,
      "lng": 74.301,
      "acc": 16,
      "source": "device"
    },
    "location": {
      "village": "Shirur",
      "ward": "1",
      "state": "Maharashtra",
      "district": "Pune",
      "taluka": "Shirur",
      "pin": "412208",
      "verified": false
    },
    "audit": {
      "brightness": 76,
      "contrast": 67,
      "sharpness": 74,
      "duplicateOf": null,
      "duplicateStatus": "clear"
    },
    "privacy": {
      "people": false,
      "private": false,
      "sign": false
    },
    "rejectReason": "Location could not be verified",
    "rejectNote": "Retake the photo at the declared site with location enabled.",
    "flagReason": "",
    "assignedTo": [],
    "flaggedBy": "",
    "flagHistory": [],
    "decisionLog": [
      {
        "at": 1780197839877,
        "by": "rev-sunil",
        "action": "rejected",
        "note": "Retake the photo at the declared site with location enabled.",
        "reason": "Location could not be verified"
      }
    ]
  },
  {
    "id": "RP-049-IMRAN-2",
    "createdAt": 1779999599877,
    "submittedAt": 1779999839877,
    "reviewedAt": 1780021439877,
    "status": "approved",
    "title": "Kirana shopfront / Ward 1",
    "assetName": "Kirana shopfront / Ward 1",
    "demo": {
      "dataset": "field-review-demo-v1",
      "caseId": "CASE-049",
      "variant": 2,
      "style": "Ward inventory",
      "reviewerId": "rev-imran"
    },
    "categories": [
      "market"
    ],
    "primaryCategory": "market",
    "description": "Ward listing for Shirur. The frame includes the grocery shop entrance and goods on display.",
    "photo": {
      "src": "demo-photos/03_category_good.jpg"
    },
    "gps": {
      "lat": 18.83,
      "lng": 74.3751,
      "acc": 5,
      "source": "exif"
    },
    "location": {
      "village": "Shirur",
      "ward": "1",
      "state": "Maharashtra",
      "district": "Pune",
      "taluka": "Shirur",
      "pin": "412208",
      "verified": true
    },
    "audit": {
      "brightness": 76,
      "contrast": 67,
      "sharpness": 74,
      "duplicateOf": null,
      "duplicateStatus": "clear"
    },
    "privacy": {
      "people": false,
      "private": false,
      "sign": false
    },
    "rejectReason": "",
    "rejectNote": "",
    "flagReason": "",
    "assignedTo": [],
    "flaggedBy": "",
    "flagHistory": [],
    "decisionLog": [
      {
        "at": 1780021439877,
        "by": "rev-imran",
        "action": "approved",
        "note": "The photo shows the grocery shop entrance and goods on display. The category and location evidence are consistent."
      }
    ]
  },
  {
    "id": "RP-049-SUNIL-2",
    "createdAt": 1779999599877,
    "submittedAt": 1779999839877,
    "reviewedAt": 1780021439877,
    "status": "approved",
    "title": "Kirana shopfront / Ward 1",
    "assetName": "Kirana shopfront / Ward 1",
    "demo": {
      "dataset": "field-review-demo-v1",
      "caseId": "CASE-049",
      "variant": 2,
      "style": "Ward inventory",
      "reviewerId": "rev-sunil"
    },
    "categories": [
      "market"
    ],
    "primaryCategory": "market",
    "description": "Ward listing for Shirur. The frame includes the grocery shop entrance and goods on display.",
    "photo": {
      "src": "demo-photos/03_category_good.jpg"
    },
    "gps": {
      "lat": 18.83,
      "lng": 74.3751,
      "acc": 5,
      "source": "exif"
    },
    "location": {
      "village": "Shirur",
      "ward": "1",
      "state": "Maharashtra",
      "district": "Pune",
      "taluka": "Shirur",
      "pin": "412208",
      "verified": true
    },
    "audit": {
      "brightness": 76,
      "contrast": 67,
      "sharpness": 74,
      "duplicateOf": null,
      "duplicateStatus": "clear"
    },
    "privacy": {
      "people": false,
      "private": false,
      "sign": false
    },
    "rejectReason": "",
    "rejectNote": "",
    "flagReason": "",
    "assignedTo": [],
    "flaggedBy": "",
    "flagHistory": [],
    "decisionLog": [
      {
        "at": 1780021439877,
        "by": "rev-sunil",
        "action": "approved",
        "note": "The photo shows the grocery shop entrance and goods on display. The category and location evidence are consistent."
      }
    ]
  },
  {
    "id": "RP-049-IMRAN-1",
    "createdAt": 1779826799877,
    "submittedAt": 1779827039877,
    "reviewedAt": 1779845039877,
    "status": "approved",
    "title": "Kirana shopfront near Shirur",
    "assetName": "Kirana shopfront near Shirur",
    "demo": {
      "dataset": "field-review-demo-v1",
      "caseId": "CASE-049",
      "variant": 1,
      "style": "Field observation",
      "reviewerId": "rev-imran"
    },
    "categories": [
      "market"
    ],
    "primaryCategory": "market",
    "description": "On-site photo showing the grocery shop entrance and goods on display. Submitted for the village asset inventory.",
    "photo": {
      "src": "demo-photos/03_category_good.jpg"
    },
    "gps": {
      "lat": 18.83,
      "lng": 74.3751,
      "acc": 5,
      "source": "exif"
    },
    "location": {
      "village": "Shirur",
      "ward": "1",
      "state": "Maharashtra",
      "district": "Pune",
      "taluka": "Shirur",
      "pin": "412208",
      "verified": true
    },
    "audit": {
      "brightness": 76,
      "contrast": 67,
      "sharpness": 74,
      "duplicateOf": null,
      "duplicateStatus": "clear"
    },
    "privacy": {
      "people": false,
      "private": false,
      "sign": false
    },
    "rejectReason": "",
    "rejectNote": "",
    "flagReason": "",
    "assignedTo": [],
    "flaggedBy": "",
    "flagHistory": [],
    "decisionLog": [
      {
        "at": 1779845039877,
        "by": "rev-imran",
        "action": "approved",
        "note": "The photo shows the grocery shop entrance and goods on display. The category and location evidence are consistent."
      }
    ]
  },
  {
    "id": "RP-049-SUNIL-1",
    "createdAt": 1779826799877,
    "submittedAt": 1779827039877,
    "reviewedAt": 1779845039877,
    "status": "approved",
    "title": "Kirana shopfront near Shirur",
    "assetName": "Kirana shopfront near Shirur",
    "demo": {
      "dataset": "field-review-demo-v1",
      "caseId": "CASE-049",
      "variant": 1,
      "style": "Field observation",
      "reviewerId": "rev-sunil"
    },
    "categories": [
      "market"
    ],
    "primaryCategory": "market",
    "description": "On-site photo showing the grocery shop entrance and goods on display. Submitted for the village asset inventory.",
    "photo": {
      "src": "demo-photos/03_category_good.jpg"
    },
    "gps": {
      "lat": 18.83,
      "lng": 74.3751,
      "acc": 5,
      "source": "exif"
    },
    "location": {
      "village": "Shirur",
      "ward": "1",
      "state": "Maharashtra",
      "district": "Pune",
      "taluka": "Shirur",
      "pin": "412208",
      "verified": true
    },
    "audit": {
      "brightness": 76,
      "contrast": 67,
      "sharpness": 74,
      "duplicateOf": null,
      "duplicateStatus": "clear"
    },
    "privacy": {
      "people": false,
      "private": false,
      "sign": false
    },
    "rejectReason": "",
    "rejectNote": "",
    "flagReason": "",
    "assignedTo": [],
    "flaggedBy": "",
    "flagHistory": [],
    "decisionLog": [
      {
        "at": 1779845039877,
        "by": "rev-sunil",
        "action": "approved",
        "note": "The photo shows the grocery shop entrance and goods on display. The category and location evidence are consistent."
      }
    ]
  },
  {
    "id": "RP-073-ASHA-5",
    "createdAt": 1770063599877,
    "submittedAt": 1770064319877,
    "reviewedAt": 1770100319877,
    "status": "rejected",
    "title": "Roadside premises inventory follow-up",
    "assetName": "Roadside premises inventory follow-up",
    "demo": {
      "dataset": "field-review-demo-v1",
      "caseId": "CASE-073",
      "variant": 5,
      "style": "Registry follow-up",
      "reviewerId": "rev-asha"
    },
    "categories": [
      "market"
    ],
    "primaryCategory": "market",
    "description": "Follow-up record for Rahu showing the frontage and a person in the doorway. Compare with earlier records where available.",
    "photo": {
      "src": "demo-photos/05_privacy_bad.jpg"
    },
    "gps": {
      "lat": 18.3175,
      "lng": 74.4667,
      "acc": 5,
      "source": "exif"
    },
    "location": {
      "village": "Rahu",
      "ward": "3",
      "state": "Maharashtra",
      "district": "Pune",
      "taluka": "Daund",
      "pin": "412207",
      "verified": true
    },
    "audit": {
      "brightness": 74,
      "contrast": 62,
      "sharpness": 67,
      "duplicateOf": null,
      "duplicateStatus": "clear"
    },
    "privacy": {
      "people": true,
      "private": false,
      "sign": false
    },
    "rejectReason": "Face or personal data visible without consent",
    "rejectNote": "Retake the photo when the person in the doorway has left the frame.",
    "flagReason": "",
    "assignedTo": [],
    "flaggedBy": "",
    "flagHistory": [],
    "decisionLog": [
      {
        "at": 1770100319877,
        "by": "rev-asha",
        "action": "rejected",
        "note": "Retake the photo when the person in the doorway has left the frame.",
        "reason": "Face or personal data visible without consent"
      }
    ]
  },
  {
    "id": "RP-073-NEHA-5",
    "createdAt": 1770063599877,
    "submittedAt": 1770064319877,
    "reviewedAt": 1770100319877,
    "status": "rejected",
    "title": "Roadside premises inventory follow-up",
    "assetName": "Roadside premises inventory follow-up",
    "demo": {
      "dataset": "field-review-demo-v1",
      "caseId": "CASE-073",
      "variant": 5,
      "style": "Registry follow-up",
      "reviewerId": "rev-neha"
    },
    "categories": [
      "market"
    ],
    "primaryCategory": "market",
    "description": "Follow-up record for Rahu showing the frontage and a person in the doorway. Compare with earlier records where available.",
    "photo": {
      "src": "demo-photos/05_privacy_bad.jpg"
    },
    "gps": {
      "lat": 18.3175,
      "lng": 74.4667,
      "acc": 5,
      "source": "exif"
    },
    "location": {
      "village": "Rahu",
      "ward": "3",
      "state": "Maharashtra",
      "district": "Pune",
      "taluka": "Daund",
      "pin": "412207",
      "verified": true
    },
    "audit": {
      "brightness": 74,
      "contrast": 62,
      "sharpness": 67,
      "duplicateOf": null,
      "duplicateStatus": "clear"
    },
    "privacy": {
      "people": true,
      "private": false,
      "sign": false
    },
    "rejectReason": "Face or personal data visible without consent",
    "rejectNote": "Retake the photo when the person in the doorway has left the frame.",
    "flagReason": "",
    "assignedTo": [],
    "flaggedBy": "",
    "flagHistory": [],
    "decisionLog": [
      {
        "at": 1770100319877,
        "by": "rev-neha",
        "action": "rejected",
        "note": "Retake the photo when the person in the doorway has left the frame.",
        "reason": "Face or personal data visible without consent"
      }
    ]
  },
  {
    "id": "RP-073-ASHA-4",
    "createdAt": 1769890799877,
    "submittedAt": 1769891519877,
    "reviewedAt": 1769923919877,
    "status": "rejected",
    "title": "Public access at roadside premises",
    "assetName": "Public access at roadside premises",
    "demo": {
      "dataset": "field-review-demo-v1",
      "caseId": "CASE-073",
      "variant": 4,
      "style": "Access survey",
      "reviewerId": "rev-asha"
    },
    "categories": [
      "market"
    ],
    "primaryCategory": "market",
    "description": "Access survey shows the frontage and a person in the doorway. Please verify the approach and entrance against this view.",
    "photo": {
      "src": "demo-photos/05_privacy_bad.jpg"
    },
    "gps": {
      "lat": 18.3175,
      "lng": 74.4667,
      "acc": 5,
      "source": "exif"
    },
    "location": {
      "village": "Rahu",
      "ward": "3",
      "state": "Maharashtra",
      "district": "Pune",
      "taluka": "Daund",
      "pin": "412207",
      "verified": true
    },
    "audit": {
      "brightness": 74,
      "contrast": 62,
      "sharpness": 67,
      "duplicateOf": null,
      "duplicateStatus": "clear"
    },
    "privacy": {
      "people": true,
      "private": false,
      "sign": false
    },
    "rejectReason": "Face or personal data visible without consent",
    "rejectNote": "Retake the photo when the person in the doorway has left the frame.",
    "flagReason": "",
    "assignedTo": [],
    "flaggedBy": "",
    "flagHistory": [],
    "decisionLog": [
      {
        "at": 1769923919877,
        "by": "rev-asha",
        "action": "rejected",
        "note": "Retake the photo when the person in the doorway has left the frame.",
        "reason": "Face or personal data visible without consent"
      }
    ]
  },
  {
    "id": "RP-073-NEHA-4",
    "createdAt": 1769890799877,
    "submittedAt": 1769891519877,
    "reviewedAt": 1769923919877,
    "status": "rejected",
    "title": "Public access at roadside premises",
    "assetName": "Public access at roadside premises",
    "demo": {
      "dataset": "field-review-demo-v1",
      "caseId": "CASE-073",
      "variant": 4,
      "style": "Access survey",
      "reviewerId": "rev-neha"
    },
    "categories": [
      "market"
    ],
    "primaryCategory": "market",
    "description": "Access survey shows the frontage and a person in the doorway. Please verify the approach and entrance against this view.",
    "photo": {
      "src": "demo-photos/05_privacy_bad.jpg"
    },
    "gps": {
      "lat": 18.3175,
      "lng": 74.4667,
      "acc": 5,
      "source": "exif"
    },
    "location": {
      "village": "Rahu",
      "ward": "3",
      "state": "Maharashtra",
      "district": "Pune",
      "taluka": "Daund",
      "pin": "412207",
      "verified": true
    },
    "audit": {
      "brightness": 74,
      "contrast": 62,
      "sharpness": 67,
      "duplicateOf": null,
      "duplicateStatus": "clear"
    },
    "privacy": {
      "people": true,
      "private": false,
      "sign": false
    },
    "rejectReason": "Face or personal data visible without consent",
    "rejectNote": "Retake the photo when the person in the doorway has left the frame.",
    "flagReason": "",
    "assignedTo": [],
    "flaggedBy": "",
    "flagHistory": [],
    "decisionLog": [
      {
        "at": 1769923919877,
        "by": "rev-neha",
        "action": "rejected",
        "note": "Retake the photo when the person in the doorway has left the frame.",
        "reason": "Face or personal data visible without consent"
      }
    ]
  },
  {
    "id": "RP-073-ASHA-3",
    "createdAt": 1769717999877,
    "submittedAt": 1769718719877,
    "reviewedAt": 1769747519877,
    "status": "rejected",
    "title": "Roadside premises condition check",
    "assetName": "Roadside premises condition check",
    "demo": {
      "dataset": "field-review-demo-v1",
      "caseId": "CASE-073",
      "variant": 3,
      "style": "Condition survey",
      "reviewerId": "rev-asha"
    },
    "categories": [
      "market"
    ],
    "primaryCategory": "market",
    "description": "Condition survey photo documenting the frontage and a person in the doorway. Assess only the parts visible from the public side.",
    "photo": {
      "src": "demo-photos/05_privacy_bad.jpg"
    },
    "gps": {
      "lat": 18.3175,
      "lng": 74.4667,
      "acc": 5,
      "source": "exif"
    },
    "location": {
      "village": "Rahu",
      "ward": "3",
      "state": "Maharashtra",
      "district": "Pune",
      "taluka": "Daund",
      "pin": "412207",
      "verified": true
    },
    "audit": {
      "brightness": 74,
      "contrast": 62,
      "sharpness": 67,
      "duplicateOf": null,
      "duplicateStatus": "clear"
    },
    "privacy": {
      "people": true,
      "private": false,
      "sign": false
    },
    "rejectReason": "Face or personal data visible without consent",
    "rejectNote": "Retake the photo when the person in the doorway has left the frame.",
    "flagReason": "",
    "assignedTo": [],
    "flaggedBy": "",
    "flagHistory": [],
    "decisionLog": [
      {
        "at": 1769747519877,
        "by": "rev-asha",
        "action": "rejected",
        "note": "Retake the photo when the person in the doorway has left the frame.",
        "reason": "Face or personal data visible without consent"
      }
    ]
  },
  {
    "id": "RP-073-NEHA-3",
    "createdAt": 1769717999877,
    "submittedAt": 1769718719877,
    "reviewedAt": 1769747519877,
    "status": "rejected",
    "title": "Roadside premises condition check",
    "assetName": "Roadside premises condition check",
    "demo": {
      "dataset": "field-review-demo-v1",
      "caseId": "CASE-073",
      "variant": 3,
      "style": "Condition survey",
      "reviewerId": "rev-neha"
    },
    "categories": [
      "market"
    ],
    "primaryCategory": "market",
    "description": "Condition survey photo documenting the frontage and a person in the doorway. Assess only the parts visible from the public side.",
    "photo": {
      "src": "demo-photos/05_privacy_bad.jpg"
    },
    "gps": {
      "lat": 18.3175,
      "lng": 74.4667,
      "acc": 5,
      "source": "exif"
    },
    "location": {
      "village": "Rahu",
      "ward": "3",
      "state": "Maharashtra",
      "district": "Pune",
      "taluka": "Daund",
      "pin": "412207",
      "verified": true
    },
    "audit": {
      "brightness": 74,
      "contrast": 62,
      "sharpness": 67,
      "duplicateOf": null,
      "duplicateStatus": "clear"
    },
    "privacy": {
      "people": true,
      "private": false,
      "sign": false
    },
    "rejectReason": "Face or personal data visible without consent",
    "rejectNote": "Retake the photo when the person in the doorway has left the frame.",
    "flagReason": "",
    "assignedTo": [],
    "flaggedBy": "",
    "flagHistory": [],
    "decisionLog": [
      {
        "at": 1769747519877,
        "by": "rev-neha",
        "action": "rejected",
        "note": "Retake the photo when the person in the doorway has left the frame.",
        "reason": "Face or personal data visible without consent"
      }
    ]
  },
  {
    "id": "RP-073-ASHA-2",
    "createdAt": 1769545199877,
    "submittedAt": 1769545919877,
    "reviewedAt": 1769571119877,
    "status": "rejected",
    "title": "Roadside premises / Ward 3",
    "assetName": "Roadside premises / Ward 3",
    "demo": {
      "dataset": "field-review-demo-v1",
      "caseId": "CASE-073",
      "variant": 2,
      "style": "Ward inventory",
      "reviewerId": "rev-asha"
    },
    "categories": [
      "market"
    ],
    "primaryCategory": "market",
    "description": "Ward listing for Rahu. The frame includes the frontage and a person in the doorway.",
    "photo": {
      "src": "demo-photos/05_privacy_bad.jpg"
    },
    "gps": {
      "lat": 18.3175,
      "lng": 74.4667,
      "acc": 5,
      "source": "exif"
    },
    "location": {
      "village": "Rahu",
      "ward": "3",
      "state": "Maharashtra",
      "district": "Pune",
      "taluka": "Daund",
      "pin": "412207",
      "verified": true
    },
    "audit": {
      "brightness": 74,
      "contrast": 62,
      "sharpness": 67,
      "duplicateOf": null,
      "duplicateStatus": "clear"
    },
    "privacy": {
      "people": true,
      "private": false,
      "sign": false
    },
    "rejectReason": "Face or personal data visible without consent",
    "rejectNote": "Retake the photo when the person in the doorway has left the frame.",
    "flagReason": "",
    "assignedTo": [],
    "flaggedBy": "",
    "flagHistory": [],
    "decisionLog": [
      {
        "at": 1769571119877,
        "by": "rev-asha",
        "action": "rejected",
        "note": "Retake the photo when the person in the doorway has left the frame.",
        "reason": "Face or personal data visible without consent"
      }
    ]
  },
  {
    "id": "RP-073-NEHA-2",
    "createdAt": 1769545199877,
    "submittedAt": 1769545919877,
    "reviewedAt": 1769571119877,
    "status": "rejected",
    "title": "Roadside premises / Ward 3",
    "assetName": "Roadside premises / Ward 3",
    "demo": {
      "dataset": "field-review-demo-v1",
      "caseId": "CASE-073",
      "variant": 2,
      "style": "Ward inventory",
      "reviewerId": "rev-neha"
    },
    "categories": [
      "market"
    ],
    "primaryCategory": "market",
    "description": "Ward listing for Rahu. The frame includes the frontage and a person in the doorway.",
    "photo": {
      "src": "demo-photos/05_privacy_bad.jpg"
    },
    "gps": {
      "lat": 18.3175,
      "lng": 74.4667,
      "acc": 5,
      "source": "exif"
    },
    "location": {
      "village": "Rahu",
      "ward": "3",
      "state": "Maharashtra",
      "district": "Pune",
      "taluka": "Daund",
      "pin": "412207",
      "verified": true
    },
    "audit": {
      "brightness": 74,
      "contrast": 62,
      "sharpness": 67,
      "duplicateOf": null,
      "duplicateStatus": "clear"
    },
    "privacy": {
      "people": true,
      "private": false,
      "sign": false
    },
    "rejectReason": "Face or personal data visible without consent",
    "rejectNote": "Retake the photo when the person in the doorway has left the frame.",
    "flagReason": "",
    "assignedTo": [],
    "flaggedBy": "",
    "flagHistory": [],
    "decisionLog": [
      {
        "at": 1769571119877,
        "by": "rev-neha",
        "action": "rejected",
        "note": "Retake the photo when the person in the doorway has left the frame.",
        "reason": "Face or personal data visible without consent"
      }
    ]
  },
  {
    "id": "RP-073-ASHA-1",
    "createdAt": 1769372399877,
    "submittedAt": 1769373119877,
    "reviewedAt": 1769394719877,
    "status": "rejected",
    "title": "Roadside premises near Rahu",
    "assetName": "Roadside premises near Rahu",
    "demo": {
      "dataset": "field-review-demo-v1",
      "caseId": "CASE-073",
      "variant": 1,
      "style": "Field observation",
      "reviewerId": "rev-asha"
    },
    "categories": [
      "market"
    ],
    "primaryCategory": "market",
    "description": "On-site photo showing the frontage and a person in the doorway. Submitted for the village asset inventory.",
    "photo": {
      "src": "demo-photos/05_privacy_bad.jpg"
    },
    "gps": {
      "lat": 18.3175,
      "lng": 74.4667,
      "acc": 5,
      "source": "exif"
    },
    "location": {
      "village": "Rahu",
      "ward": "3",
      "state": "Maharashtra",
      "district": "Pune",
      "taluka": "Daund",
      "pin": "412207",
      "verified": true
    },
    "audit": {
      "brightness": 74,
      "contrast": 62,
      "sharpness": 67,
      "duplicateOf": null,
      "duplicateStatus": "clear"
    },
    "privacy": {
      "people": true,
      "private": false,
      "sign": false
    },
    "rejectReason": "Face or personal data visible without consent",
    "rejectNote": "Retake the photo when the person in the doorway has left the frame.",
    "flagReason": "",
    "assignedTo": [],
    "flaggedBy": "",
    "flagHistory": [],
    "decisionLog": [
      {
        "at": 1769394719877,
        "by": "rev-asha",
        "action": "rejected",
        "note": "Retake the photo when the person in the doorway has left the frame.",
        "reason": "Face or personal data visible without consent"
      }
    ]
  },
  {
    "id": "RP-073-NEHA-1",
    "createdAt": 1769372399877,
    "submittedAt": 1769373119877,
    "reviewedAt": 1769394719877,
    "status": "rejected",
    "title": "Roadside premises near Rahu",
    "assetName": "Roadside premises near Rahu",
    "demo": {
      "dataset": "field-review-demo-v1",
      "caseId": "CASE-073",
      "variant": 1,
      "style": "Field observation",
      "reviewerId": "rev-neha"
    },
    "categories": [
      "market"
    ],
    "primaryCategory": "market",
    "description": "On-site photo showing the frontage and a person in the doorway. Submitted for the village asset inventory.",
    "photo": {
      "src": "demo-photos/05_privacy_bad.jpg"
    },
    "gps": {
      "lat": 18.3175,
      "lng": 74.4667,
      "acc": 5,
      "source": "exif"
    },
    "location": {
      "village": "Rahu",
      "ward": "3",
      "state": "Maharashtra",
      "district": "Pune",
      "taluka": "Daund",
      "pin": "412207",
      "verified": true
    },
    "audit": {
      "brightness": 74,
      "contrast": 62,
      "sharpness": 67,
      "duplicateOf": null,
      "duplicateStatus": "clear"
    },
    "privacy": {
      "people": true,
      "private": false,
      "sign": false
    },
    "rejectReason": "Face or personal data visible without consent",
    "rejectNote": "Retake the photo when the person in the doorway has left the frame.",
    "flagReason": "",
    "assignedTo": [],
    "flaggedBy": "",
    "flagHistory": [],
    "decisionLog": [
      {
        "at": 1769394719877,
        "by": "rev-neha",
        "action": "rejected",
        "note": "Retake the photo when the person in the doorway has left the frame.",
        "reason": "Face or personal data visible without consent"
      }
    ]
  },
  {
    "id": "RP-097-DEMO-5",
    "createdAt": 1758572399877,
    "submittedAt": 1758572639877,
    "reviewedAt": 1758612239877,
    "status": "rejected",
    "title": "Village temple inventory follow-up",
    "assetName": "Village temple inventory follow-up",
    "demo": {
      "dataset": "field-review-demo-v1",
      "caseId": "CASE-097",
      "variant": 5,
      "style": "Registry follow-up",
      "reviewerId": "rev-demo"
    },
    "categories": [
      "worship"
    ],
    "primaryCategory": "worship",
    "description": "Follow-up record for Pimpalgaon showing the small shrine, steps and courtyard. Compare with earlier records where available.",
    "photo": {
      "src": "demo-photos/06_duplicate_good.jpg"
    },
    "gps": {
      "lat": 18.8353,
      "lng": 74.3649,
      "acc": 5,
      "source": "exif"
    },
    "location": {
      "village": "Pimpalgaon",
      "ward": "6",
      "state": "Maharashtra",
      "district": "Pune",
      "taluka": "Shirur",
      "pin": "412502",
      "verified": true
    },
    "audit": {
      "brightness": 72,
      "contrast": 57,
      "sharpness": 60,
      "duplicateOf": "RP-097-DEMO-1"
    },
    "privacy": {
      "people": false,
      "private": false,
      "sign": false
    },
    "rejectReason": "Duplicate submission",
    "rejectNote": "The same photo already has an accepted record for this case.",
    "flagReason": "",
    "assignedTo": [],
    "flaggedBy": "",
    "flagHistory": [],
    "decisionLog": [
      {
        "at": 1758612239877,
        "by": "rev-demo",
        "action": "rejected",
        "note": "The same photo already has an accepted record for this case.",
        "reason": "Duplicate submission"
      }
    ]
  },
  {
    "id": "RP-097-IMRAN-5",
    "createdAt": 1758572399877,
    "submittedAt": 1758572639877,
    "reviewedAt": 1758612239877,
    "status": "rejected",
    "title": "Village temple inventory follow-up",
    "assetName": "Village temple inventory follow-up",
    "demo": {
      "dataset": "field-review-demo-v1",
      "caseId": "CASE-097",
      "variant": 5,
      "style": "Registry follow-up",
      "reviewerId": "rev-imran"
    },
    "categories": [
      "worship"
    ],
    "primaryCategory": "worship",
    "description": "Follow-up record for Pimpalgaon showing the small shrine, steps and courtyard. Compare with earlier records where available.",
    "photo": {
      "src": "demo-photos/06_duplicate_good.jpg"
    },
    "gps": {
      "lat": 18.8353,
      "lng": 74.3649,
      "acc": 5,
      "source": "exif"
    },
    "location": {
      "village": "Pimpalgaon",
      "ward": "6",
      "state": "Maharashtra",
      "district": "Pune",
      "taluka": "Shirur",
      "pin": "412502",
      "verified": true
    },
    "audit": {
      "brightness": 72,
      "contrast": 57,
      "sharpness": 60,
      "duplicateOf": "RP-097-IMRAN-1"
    },
    "privacy": {
      "people": false,
      "private": false,
      "sign": false
    },
    "rejectReason": "Duplicate submission",
    "rejectNote": "The same photo already has an accepted record for this case.",
    "flagReason": "",
    "assignedTo": [],
    "flaggedBy": "",
    "flagHistory": [],
    "decisionLog": [
      {
        "at": 1758612239877,
        "by": "rev-imran",
        "action": "rejected",
        "note": "The same photo already has an accepted record for this case.",
        "reason": "Duplicate submission"
      }
    ]
  },
  {
    "id": "RP-097-DEMO-4",
    "createdAt": 1758399599877,
    "submittedAt": 1758399839877,
    "reviewedAt": 1758435839877,
    "status": "approved",
    "title": "Public access at village temple",
    "assetName": "Public access at village temple",
    "demo": {
      "dataset": "field-review-demo-v1",
      "caseId": "CASE-097",
      "variant": 4,
      "style": "Access survey",
      "reviewerId": "rev-demo"
    },
    "categories": [
      "worship"
    ],
    "primaryCategory": "worship",
    "description": "Access survey shows the small shrine, steps and courtyard. Please verify the approach and entrance against this view.",
    "photo": {
      "src": "demo-photos/06_duplicate_good.jpg"
    },
    "gps": {
      "lat": 18.8353,
      "lng": 74.3649,
      "acc": 5,
      "source": "exif"
    },
    "location": {
      "village": "Pimpalgaon",
      "ward": "6",
      "state": "Maharashtra",
      "district": "Pune",
      "taluka": "Shirur",
      "pin": "412502",
      "verified": true
    },
    "audit": {
      "brightness": 72,
      "contrast": 57,
      "sharpness": 60,
      "duplicateOf": null,
      "duplicateStatus": "clear"
    },
    "privacy": {
      "people": false,
      "private": false,
      "sign": false
    },
    "rejectReason": "",
    "rejectNote": "",
    "flagReason": "",
    "assignedTo": [],
    "flaggedBy": "",
    "flagHistory": [],
    "decisionLog": [
      {
        "at": 1758435839877,
        "by": "rev-demo",
        "action": "approved",
        "note": "The photo shows the small shrine, steps and courtyard. The category and location evidence are consistent."
      }
    ]
  },
  {
    "id": "RP-097-IMRAN-4",
    "createdAt": 1758399599877,
    "submittedAt": 1758399839877,
    "reviewedAt": 1758435839877,
    "status": "approved",
    "title": "Public access at village temple",
    "assetName": "Public access at village temple",
    "demo": {
      "dataset": "field-review-demo-v1",
      "caseId": "CASE-097",
      "variant": 4,
      "style": "Access survey",
      "reviewerId": "rev-imran"
    },
    "categories": [
      "worship"
    ],
    "primaryCategory": "worship",
    "description": "Access survey shows the small shrine, steps and courtyard. Please verify the approach and entrance against this view.",
    "photo": {
      "src": "demo-photos/06_duplicate_good.jpg"
    },
    "gps": {
      "lat": 18.8353,
      "lng": 74.3649,
      "acc": 5,
      "source": "exif"
    },
    "location": {
      "village": "Pimpalgaon",
      "ward": "6",
      "state": "Maharashtra",
      "district": "Pune",
      "taluka": "Shirur",
      "pin": "412502",
      "verified": true
    },
    "audit": {
      "brightness": 72,
      "contrast": 57,
      "sharpness": 60,
      "duplicateOf": null,
      "duplicateStatus": "clear"
    },
    "privacy": {
      "people": false,
      "private": false,
      "sign": false
    },
    "rejectReason": "",
    "rejectNote": "",
    "flagReason": "",
    "assignedTo": [],
    "flaggedBy": "",
    "flagHistory": [],
    "decisionLog": [
      {
        "at": 1758435839877,
        "by": "rev-imran",
        "action": "approved",
        "note": "The photo shows the small shrine, steps and courtyard. The category and location evidence are consistent."
      }
    ]
  },
  {
    "id": "RP-097-DEMO-3",
    "createdAt": 1758226799877,
    "submittedAt": 1758227039877,
    "reviewedAt": 1758259439877,
    "status": "rejected",
    "title": "Village temple condition check",
    "assetName": "Village temple condition check",
    "demo": {
      "dataset": "field-review-demo-v1",
      "caseId": "CASE-097",
      "variant": 3,
      "style": "Condition survey",
      "reviewerId": "rev-demo"
    },
    "categories": [
      "worship"
    ],
    "primaryCategory": "worship",
    "description": "Condition survey photo documenting the small shrine, steps and courtyard. Assess only the parts visible from the public side.",
    "photo": {
      "src": "demo-photos/06_duplicate_good.jpg"
    },
    "gps": {
      "lat": 18.9083,
      "lng": 74.29169999999999,
      "acc": 16,
      "source": "device"
    },
    "location": {
      "village": "Pimpalgaon",
      "ward": "6",
      "state": "Maharashtra",
      "district": "Pune",
      "taluka": "Shirur",
      "pin": "412502",
      "verified": false
    },
    "audit": {
      "brightness": 72,
      "contrast": 57,
      "sharpness": 60,
      "duplicateOf": null,
      "duplicateStatus": "clear"
    },
    "privacy": {
      "people": false,
      "private": false,
      "sign": false
    },
    "rejectReason": "Location could not be verified",
    "rejectNote": "Retake the photo at the declared site with location enabled.",
    "flagReason": "",
    "assignedTo": [],
    "flaggedBy": "",
    "flagHistory": [],
    "decisionLog": [
      {
        "at": 1758259439877,
        "by": "rev-demo",
        "action": "rejected",
        "note": "Retake the photo at the declared site with location enabled.",
        "reason": "Location could not be verified"
      }
    ]
  },
  {
    "id": "RP-097-IMRAN-3",
    "createdAt": 1758226799877,
    "submittedAt": 1758227039877,
    "reviewedAt": 1758259439877,
    "status": "rejected",
    "title": "Village temple condition check",
    "assetName": "Village temple condition check",
    "demo": {
      "dataset": "field-review-demo-v1",
      "caseId": "CASE-097",
      "variant": 3,
      "style": "Condition survey",
      "reviewerId": "rev-imran"
    },
    "categories": [
      "worship"
    ],
    "primaryCategory": "worship",
    "description": "Condition survey photo documenting the small shrine, steps and courtyard. Assess only the parts visible from the public side.",
    "photo": {
      "src": "demo-photos/06_duplicate_good.jpg"
    },
    "gps": {
      "lat": 18.9083,
      "lng": 74.29169999999999,
      "acc": 16,
      "source": "device"
    },
    "location": {
      "village": "Pimpalgaon",
      "ward": "6",
      "state": "Maharashtra",
      "district": "Pune",
      "taluka": "Shirur",
      "pin": "412502",
      "verified": false
    },
    "audit": {
      "brightness": 72,
      "contrast": 57,
      "sharpness": 60,
      "duplicateOf": null,
      "duplicateStatus": "clear"
    },
    "privacy": {
      "people": false,
      "private": false,
      "sign": false
    },
    "rejectReason": "Location could not be verified",
    "rejectNote": "Retake the photo at the declared site with location enabled.",
    "flagReason": "",
    "assignedTo": [],
    "flaggedBy": "",
    "flagHistory": [],
    "decisionLog": [
      {
        "at": 1758259439877,
        "by": "rev-imran",
        "action": "rejected",
        "note": "Retake the photo at the declared site with location enabled.",
        "reason": "Location could not be verified"
      }
    ]
  },
  {
    "id": "RP-097-DEMO-2",
    "createdAt": 1758053999877,
    "submittedAt": 1758054239877,
    "reviewedAt": 1758083039877,
    "status": "approved",
    "title": "Village temple / Ward 6",
    "assetName": "Village temple / Ward 6",
    "demo": {
      "dataset": "field-review-demo-v1",
      "caseId": "CASE-097",
      "variant": 2,
      "style": "Ward inventory",
      "reviewerId": "rev-demo"
    },
    "categories": [
      "worship"
    ],
    "primaryCategory": "worship",
    "description": "Ward listing for Pimpalgaon. The frame includes the small shrine, steps and courtyard.",
    "photo": {
      "src": "demo-photos/06_duplicate_good.jpg"
    },
    "gps": {
      "lat": 18.8353,
      "lng": 74.3649,
      "acc": 5,
      "source": "exif"
    },
    "location": {
      "village": "Pimpalgaon",
      "ward": "6",
      "state": "Maharashtra",
      "district": "Pune",
      "taluka": "Shirur",
      "pin": "412502",
      "verified": true
    },
    "audit": {
      "brightness": 72,
      "contrast": 57,
      "sharpness": 60,
      "duplicateOf": null,
      "duplicateStatus": "clear"
    },
    "privacy": {
      "people": false,
      "private": false,
      "sign": false
    },
    "rejectReason": "",
    "rejectNote": "",
    "flagReason": "",
    "assignedTo": [],
    "flaggedBy": "",
    "flagHistory": [],
    "decisionLog": [
      {
        "at": 1758083039877,
        "by": "rev-demo",
        "action": "approved",
        "note": "The photo shows the small shrine, steps and courtyard. The category and location evidence are consistent."
      }
    ]
  },
  {
    "id": "RP-097-IMRAN-2",
    "createdAt": 1758053999877,
    "submittedAt": 1758054239877,
    "reviewedAt": 1758083039877,
    "status": "approved",
    "title": "Village temple / Ward 6",
    "assetName": "Village temple / Ward 6",
    "demo": {
      "dataset": "field-review-demo-v1",
      "caseId": "CASE-097",
      "variant": 2,
      "style": "Ward inventory",
      "reviewerId": "rev-imran"
    },
    "categories": [
      "worship"
    ],
    "primaryCategory": "worship",
    "description": "Ward listing for Pimpalgaon. The frame includes the small shrine, steps and courtyard.",
    "photo": {
      "src": "demo-photos/06_duplicate_good.jpg"
    },
    "gps": {
      "lat": 18.8353,
      "lng": 74.3649,
      "acc": 5,
      "source": "exif"
    },
    "location": {
      "village": "Pimpalgaon",
      "ward": "6",
      "state": "Maharashtra",
      "district": "Pune",
      "taluka": "Shirur",
      "pin": "412502",
      "verified": true
    },
    "audit": {
      "brightness": 72,
      "contrast": 57,
      "sharpness": 60,
      "duplicateOf": null,
      "duplicateStatus": "clear"
    },
    "privacy": {
      "people": false,
      "private": false,
      "sign": false
    },
    "rejectReason": "",
    "rejectNote": "",
    "flagReason": "",
    "assignedTo": [],
    "flaggedBy": "",
    "flagHistory": [],
    "decisionLog": [
      {
        "at": 1758083039877,
        "by": "rev-imran",
        "action": "approved",
        "note": "The photo shows the small shrine, steps and courtyard. The category and location evidence are consistent."
      }
    ]
  },
  {
    "id": "RP-097-DEMO-1",
    "createdAt": 1757881199877,
    "submittedAt": 1757881439877,
    "reviewedAt": 1757906639877,
    "status": "approved",
    "title": "Village temple near Pimpalgaon",
    "assetName": "Village temple near Pimpalgaon",
    "demo": {
      "dataset": "field-review-demo-v1",
      "caseId": "CASE-097",
      "variant": 1,
      "style": "Field observation",
      "reviewerId": "rev-demo"
    },
    "categories": [
      "worship"
    ],
    "primaryCategory": "worship",
    "description": "On-site photo showing the small shrine, steps and courtyard. Submitted for the village asset inventory.",
    "photo": {
      "src": "demo-photos/06_duplicate_good.jpg"
    },
    "gps": {
      "lat": 18.8353,
      "lng": 74.3649,
      "acc": 5,
      "source": "exif"
    },
    "location": {
      "village": "Pimpalgaon",
      "ward": "6",
      "state": "Maharashtra",
      "district": "Pune",
      "taluka": "Shirur",
      "pin": "412502",
      "verified": true
    },
    "audit": {
      "brightness": 72,
      "contrast": 57,
      "sharpness": 60,
      "duplicateOf": null,
      "duplicateStatus": "clear"
    },
    "privacy": {
      "people": false,
      "private": false,
      "sign": false
    },
    "rejectReason": "",
    "rejectNote": "",
    "flagReason": "",
    "assignedTo": [],
    "flaggedBy": "",
    "flagHistory": [],
    "decisionLog": [
      {
        "at": 1757906639877,
        "by": "rev-demo",
        "action": "approved",
        "note": "The photo shows the small shrine, steps and courtyard. The category and location evidence are consistent."
      }
    ]
  },
  {
    "id": "RP-097-IMRAN-1",
    "createdAt": 1757881199877,
    "submittedAt": 1757881439877,
    "reviewedAt": 1757906639877,
    "status": "approved",
    "title": "Village temple near Pimpalgaon",
    "assetName": "Village temple near Pimpalgaon",
    "demo": {
      "dataset": "field-review-demo-v1",
      "caseId": "CASE-097",
      "variant": 1,
      "style": "Field observation",
      "reviewerId": "rev-imran"
    },
    "categories": [
      "worship"
    ],
    "primaryCategory": "worship",
    "description": "On-site photo showing the small shrine, steps and courtyard. Submitted for the village asset inventory.",
    "photo": {
      "src": "demo-photos/06_duplicate_good.jpg"
    },
    "gps": {
      "lat": 18.8353,
      "lng": 74.3649,
      "acc": 5,
      "source": "exif"
    },
    "location": {
      "village": "Pimpalgaon",
      "ward": "6",
      "state": "Maharashtra",
      "district": "Pune",
      "taluka": "Shirur",
      "pin": "412502",
      "verified": true
    },
    "audit": {
      "brightness": 72,
      "contrast": 57,
      "sharpness": 60,
      "duplicateOf": null,
      "duplicateStatus": "clear"
    },
    "privacy": {
      "people": false,
      "private": false,
      "sign": false
    },
    "rejectReason": "",
    "rejectNote": "",
    "flagReason": "",
    "assignedTo": [],
    "flaggedBy": "",
    "flagHistory": [],
    "decisionLog": [
      {
        "at": 1757906639877,
        "by": "rev-imran",
        "action": "approved",
        "note": "The photo shows the small shrine, steps and courtyard. The category and location evidence are consistent."
      }
    ]
  }
];
