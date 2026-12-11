<?php

namespace Admi;

use Doctrine\DBAL\Types\IntegerType;
/**
 * DeTicket
 *
 * @Table(name="de_ticket")
 * @Entity
 */
class DeTicket
{
    public function getASClassName()
    {
        return 'db.iceBoss.DeTicket';
    }
     
    /**
     * @var bigint $id
     * 
     * @Column(name="id", type="bigint", nullable=false)
     * @Id
     */
    public $id;

    /**
     * @var string $folio
     *
     * @Column(name="folio", type="string", length=9, nullable=true)
     * @Id
     */
    public $folio;

    /**
     * @var string $cveArt
     *
     * @Column(name="cve_art", type="string", length=30, nullable=true)
     */
    public $cveArt;
    
    /**
     * @var string $cveAlt
     *
     * @Column(name="cve_alt", type="string", length=30, nullable=true)
     */
    public $cveAlt;

    /**
     * @var string $cveAlm
     *
     * @Column(name="cve_alm", type="string", length=3, nullable=true)
     */
    public $cveAlm;

    /**
     * @var integer $cantid
     *
     * @Column(name="cantid", type="decimal", nullable=true)
     */
    public $cantid;

    /**
     * @var decimal $precio
     *
     * @Column(name="precio", type="decimal", nullable=true)
     */
    public $precio;
    
    /**
     * @var decimal $importe
     *
     * @Column(name="importe", type="decimal", nullable=true)
     */
    public $importe;
    
    /**
     * @var string $tipPre
     *
     * @Column(name="tip_pre", type="string", length=2, nullable=true)
     */
    public $tipPre;
	
     /**
     * @var decimal $subtotal
     *
     * @Column(name="subtotal", type="decimal", nullable=true)
     */
    public $subtotal;

    /**
     * @var decimal $total
     *
     * @Column(name="total", type="decimal", nullable=true)
     */
    public $total;
    
	/**
     * @var datetime $fecha
     *
     * @Column(name="fecha", type="datetime", nullable=true)
     */
    public $fecha;
    
     /**
     * @var string $descri
     *
     * @Column(name="descri", type="string", length=100, nullable=true)
     */
    public $descri;
    
     /**
     * @var decimal $impue
     *
     * @Column(name="impue", type="decimal", nullable=true)
     */
    public $impue;

    /**
     * @var integer $cvePrm
     *
     * @Column(name="cve_prm", type="integer", nullable=true)
     */
    public $cvePrm;    
    
    /**
     * @var string $tipPres
     *
     * @Column(name="tip_pres",  type="string", length=40, nullable=true)
     */
    public $tipPres;
    
    
    
    
    
    /**
	 * @return the $cvePrm
	 */
	public function getCvePrm() {
		return $this->cvePrm;
	}

	/**
	 * @param number $cvePrm
	 */
	public function setCvePrm($cvePrm) {
		$this->cvePrm = $cvePrm;
	}

	/**
     * Set id
     *
     * @param integer $id
     */
    public function setId($id)
    {
        $this->id = $id;
    }

    /**
     * Get id
     *
     * @return integer $id
     */
    public function getId()
    {
        return $this->id;
    }
    
	/**
     * Set folio
     *
     * @param string $folio
     */
    public function setFolio($folio)
    {
        $this->folio = $folio;
    }

    /**
     * Get folio
     *
     * @return string $folio
     */
    public function getFolio()
    {
        return $this->folio;
    }

    /**
     * Set cveArt
     *
     * @param string $cveArt
     */
    public function setCveArt($cveArt)
    {
        $this->cveArt = $cveArt;
    }

    /**
     * Get cveArt
     *
     * @return string $cveArt
     */
    public function getCveArt()
    {
        return $this->cveArt;
    }
    	
	/**
     * Set cveAlt
     *
     * @param string $cveAlt
     */
    public function setCveAlt($cveAlt)
    {
        $this->cveAlt = $cveAlt;
    }

    /**
     * Get cveAlt
     *
     * @return string $cveAlt
     */
    public function getCveAlt()
    {
        return $this->cveAlt;
    }

    /**
     * Set cveAlm
     *
     * @param string $cveAlm
     */
    public function setCveAlm($cveAlm)
    {
        $this->cveAlm = $cveAlm;
    }

    /**
     * Get cveAlm
     *
     * @return string $cveAlm
     */
    public function getCveAlm()
    {
        return $this->cveAlm;
    }

    /**
     * Set cantid
     *
     * @param decimal $cantid
     */
    public function setCantid($cantid)
    {
        $this->cantid = $cantid;
    }

    /**
     * Get cantid
     *
     * @return decimal $cantid
     */
    public function getCantid()
    {
        return $this->cantid;
    }
    
  	/**
     * Set precio
     *
     * @param decimal $precio
     */
    public function setPrecio($precio)
    {
        $this->precio = $precio;
    }

    /**
     * Get precio
     *
     * @return decimal $precio
     */
    public function getPrecio()
    {
        return $this->precio;
    }
    
	/**
     * Set importe
     *
     * @param decimal $importe
     */
    public function setImporte($importe)
    {
        $this->importe = $importe;
    }

    /**
     * Get importe
     *
     * @return decimal $importe
     */
    public function getImporte()
    {
        return $this->importe;
    }

    /**
     * Set tipPre
     *
     * @param string $tipPre
     */
    public function setTipPre($tipPre)
    {
        $this->tipPre = $tipPre;
    }

    /**
     * Get tipPre
     *
     * @return string $tipPre
     */
    public function getTipPre()
    {
        return $this->tipPre;
    }

    /**
     * Set subtotal
     *
     * @param decimal $subtotal
     */
    public function setSubtotal($subtotal)
    {
        $this->subtotal = $subtotal;
    }

    /**
     * Get subtotal
     *
     * @return decimal $subtotal
     */
    public function getSubtotal()
    {
        return $this->subtotal;
    }
    
	/**
     * Set total
     *
     * @param decimal $total
     */
    public function setTotal($total)
    {
        $this->total = $total;
    }

    /**
     * Get total
     *
     * @return decimal $total
     */
    public function getTotal()
    {
        return $this->total;
    }
    
	/**
     * Set fecha
     *
     * @param datetime $fecha
     */
    public function setFecha($fecha)
    {
        $this->fecha = $fecha;
    }

    /**
     * Get fecha
     *
     * @return datetime $fecha
     */
    public function getFecha()
    {
        return $this->fecha;
    }
    
	/**
     * Set descri
     *
     * @param string $descri
     */
    public function setDescri($descri)
    {
        $this->descri = $descri;
    }

    /**
     * Get descri
     *
     * @return string $descri
     */
    public function getDescri()
    {
        return $this->descri;
    }
    
	/**
     * Set impue
     *
     * @param decimal $impue
     */
    public function setImpue($impue)
    {
        $this->impue = $impue;
    }

    /**
     * Get impue
     *
     * @return decimal $impue
     */
    public function getImpue()
    {
        return $this->impue;
    }
    
	/**
	 * Set tipPres
	 * 
     * @return string $tipPres
     */
    public function getTipPres()
    {
        return $this->tipPres;
    }

	/**
	 * Get tipPres
	 * 
     * @param string $tipPres
     */
    public function setTipPres($tipPres)
    {
        $this->tipPres = $tipPres;
    }

    
    
}